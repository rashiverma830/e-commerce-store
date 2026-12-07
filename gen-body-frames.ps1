Add-Type -AssemblyName System.Drawing

$angles = @(0, 45, 90, 135, 180, 225, 270, 315)
$variants = @(
    @{ Name = 'plus';     ScaleX = 1.18; ScaleY = 0.98 },
    @{ Name = 'curvy';    ScaleX = 1.10; ScaleY = 1.00 },
    @{ Name = 'slim';     ScaleX = 0.90; ScaleY = 1.02 },
    @{ Name = 'athletic'; ScaleX = 0.96; ScaleY = 1.01 }
)

foreach ($deg in $angles) {
    $inPath = "public/images/female-grey-$deg.png"
    if (Test-Path $inPath) {
        $src = [System.Drawing.Bitmap]::FromFile($inPath)
        $w = $src.Width
        $h = $src.Height

        foreach ($v in $variants) {
            $nw = [int]($w * $v.ScaleX)
            $nh = [int]($h * $v.ScaleY)

            $dst = New-Object System.Drawing.Bitmap($w, $h)
            $g = [System.Drawing.Graphics]::FromImage($dst)
            $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
            $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
            $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

            $px = [int](($w - $nw) / 2)
            $py = [int]($h - $nh) # anchor to feet

            $g.DrawImage($src, $px, $py, $nw, $nh)
            $g.Dispose()

            $outPath = "public/images/female-grey-$($v.Name)-$deg.png"
            $dst.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
            $dst.Dispose()
        }
        $src.Dispose()
    }
}

# Also generate male variants from male-turn
foreach ($deg in $angles) {
    $inPath = "public/images/male-turn-$deg.png"
    if (Test-Path $inPath) {
        $src = [System.Drawing.Bitmap]::FromFile($inPath)
        $w = $src.Width
        $h = $src.Height

        $maleVariants = @(
            @{ Name = 'plus';     ScaleX = 1.18; ScaleY = 0.98 },
            @{ Name = 'muscular'; ScaleX = 1.12; ScaleY = 1.00 },
            @{ Name = 'slim';     ScaleX = 0.90; ScaleY = 1.02 },
            @{ Name = 'athletic'; ScaleX = 0.97; ScaleY = 1.01 }
        )

        foreach ($v in $maleVariants) {
            $nw = [int]($w * $v.ScaleX)
            $nh = [int]($h * $v.ScaleY)

            $dst = New-Object System.Drawing.Bitmap($w, $h)
            $g = [System.Drawing.Graphics]::FromImage($dst)
            $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
            $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
            $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

            $px = [int](($w - $nw) / 2)
            $py = [int]($h - $nh)

            $g.DrawImage($src, $px, $py, $nw, $nh)
            $g.Dispose()

            $outPath = "public/images/male-turn-$($v.Name)-$deg.png"
            $dst.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
            $dst.Dispose()
        }
        $src.Dispose()
    }
}

Write-Output "ALL_DONE"
