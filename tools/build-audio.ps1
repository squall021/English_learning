$ErrorActionPreference = 'Stop'

# 從教材產生 MP3 和逐句時間碼。網站本身不需要這些製作工具。
Add-Type -AssemblyName System.Speech
$root = Split-Path -Parent $PSScriptRoot
$audioRoot = Join-Path $root 'assets/audio'
$temporary = Join-Path ([System.IO.Path]::GetTempPath()) ('english-learning-audio-' + [guid]::NewGuid())
$utf8 = [System.Text.UTF8Encoding]::new($false)
$format = [System.Speech.AudioFormat.SpeechAudioFormatInfo]::new(22050, 'Sixteen', 'Mono')
$speaker = [System.Speech.Synthesis.SpeechSynthesizer]::new()
$cues = [ordered]@{}

function Invoke-FFmpeg {
    & ffmpeg -nostdin -hide_banner -loglevel error -y @args
    if ($LASTEXITCODE -ne 0) { throw 'FFmpeg could not create the audio file.' }
}

function Write-SpeechWave($text, $path, $pitch) {
    $safeText = [System.Security.SecurityElement]::Escape($text)
    # spoken 欄位以 {ABC} 指定逐字念字母名稱，避免把姓名拼法讀成一個單字。
    $safeText = $safeText -creplace '\{([A-Z]+)\}', '<say-as interpret-as="characters">$1</say-as>'
    $ssml = "<speak version='1.0' xml:lang='en-US' xmlns='http://www.w3.org/2001/10/synthesis'><voice name='$($speaker.Voice.Name)'><prosody pitch='$pitch' rate='-10%'>$safeText</prosody></voice></speak>"
    $speaker.SetOutputToWaveFile($path, $format)
    try { $speaker.SpeakSsml($ssml) } finally { $speaker.SetOutputToNull() }
}

function Get-WaveDuration($path) {
    $duration = & ffprobe -v error -show_entries format=duration -of 'default=nokey=1:noprint_wrappers=1' $path
    if ($LASTEXITCODE -ne 0) { throw "Could not read the audio duration of $path." }
    [double]::Parse($duration.Trim(), [System.Globalization.CultureInfo]::InvariantCulture)
}

Push-Location -LiteralPath $root
try {
    $previousEncoding = [Console]::OutputEncoding
    try {
        [Console]::OutputEncoding = $utf8
        $source = @'
import { lessons } from './courses/index.mjs';
console.log(JSON.stringify(lessons.filter(({ dialogue }) => dialogue).map(({ id, dialogue, drills, practice, final }) => ({
  id, lines: dialogue.lines,
  clips: [
    ...drills.map(({ en, spoken }, index) => ({ id: `drill-${index + 1}`, text: spoken ?? en })),
    ...[...practice, final].filter(({ en, listen }) => en || listen)
      .map(({ id, en, spoken, listen }) => ({ id, text: spoken ?? en ?? listen.spoken ?? listen.text, pitch: 'medium' })),
  ],
}))));
'@
        $manifestJson = & node --input-type=module -e $source
        if ($LASTEXITCODE -ne 0) { throw 'Could not load the lesson audio manifest.' }
        $manifest = ConvertFrom-Json -InputObject $manifestJson
    } finally {
        [Console]::OutputEncoding = $previousEncoding
    }
    $voice = $speaker.GetInstalledVoices() | Where-Object { $_.Enabled -and $_.VoiceInfo.Culture.Name -eq 'en-US' } | Select-Object -First 1
    if (!$voice) { throw 'Install a Windows en-US speech synthesis voice and try again.' }
    $speaker.SelectVoice($voice.VoiceInfo.Name)
    New-Item -ItemType Directory -Path $temporary, $audioRoot -Force | Out-Null
    $silencePath = Join-Path $temporary 'gap.wav'
    $gap = 0.3
    Invoke-FFmpeg -f lavfi -i 'anullsrc=r=22050:cl=mono' -t '0.3' -acodec pcm_s16le $silencePath

    foreach ($lesson in $manifest) {
        $folder = Join-Path $audioRoot $lesson.id
        New-Item -ItemType Directory -Path $folder -Force | Out-Null
        $list = [System.Collections.Generic.List[string]]::new()
        $times = [System.Collections.Generic.List[object]]::new()
        $start = 0
        foreach ($line in $lesson.lines) {
            $filename = "line-$($times.Count).wav"
            $wavePath = Join-Path $temporary $filename
            $text = if ($line.Count -gt 3) { $line[3] } else { $line[1] }
            $pitch = if ($line[0] -eq 0) { 'medium' } else { 'low' }
            Write-SpeechWave $text $wavePath $pitch
            $end = $start + (Get-WaveDuration $wavePath)
            $times.Add(@([Math]::Round($start, 3), [Math]::Round($end, 3)))
            if ($list.Count -gt 0) { $list.Add("file 'gap.wav'") }
            $list.Add("file '$filename'")
            $start = $end + $gap
        }
        $listPath = Join-Path $temporary 'dialogue.txt'
        [System.IO.File]::WriteAllLines($listPath, $list, $utf8)
        Invoke-FFmpeg -f concat -i $listPath -acodec libmp3lame -ab 64k (Join-Path $folder 'dialogue.mp3')
        $cues[$lesson.id] = $times.ToArray()

        foreach ($clip in $lesson.clips) {
            $wavePath = Join-Path $temporary 'clip.wav'
            $pitch = if ($clip.pitch) { $clip.pitch } else { 'low' }
            Write-SpeechWave $clip.text $wavePath $pitch
            Invoke-FFmpeg -i $wavePath -acodec libmp3lame -ab 64k (Join-Path $folder "$($clip.id).mp3")
        }
        Write-Output $lesson.id
    }

    $entries = foreach ($id in $cues.Keys) {
        '  "' + $id + '": ' + (ConvertTo-Json -InputObject $cues[$id] -Depth 5 -Compress)
    }
    $contents = "// 由 tools/build-audio.ps1 依課程對話產生。`nexport const dialogueCues = {`n" + ($entries -join ",`n") + "`n};`n"
    [System.IO.File]::WriteAllText((Join-Path $audioRoot 'cues.mjs'), $contents, $utf8)
} finally {
    $speaker.Dispose()
    Pop-Location
    if (Test-Path -LiteralPath $temporary) {
        $resolvedTemporary = (Resolve-Path -LiteralPath $temporary).Path
        if ($resolvedTemporary -eq $temporary) { Remove-Item -LiteralPath $resolvedTemporary -Recurse }
    }
}
