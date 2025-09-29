@echo off
setlocal enabledelayedexpansion

set "local_key="
set "found_key=false"
set "packageJsonPath=.\package.json"
set "targetUrl=https://mapfre-libraries-dot-gcp-pro-chatbotsvc-5b00.ew.r.appspot.com/develop-cx/emergya-conversation-history-cx.tgz"
set "newUrl=%targetUrl%?key=%local_key%"
set "tempFile=%packageJsonPath%.tmp"

for %%f in (
    .\mapfre.properties
    ..\mapfre.properties
    ..\..\mapfre.properties
    ..\..\..\mapfre.properties
) do (
    if exist %%f (
        for /f "usebackq delims=" %%a in (%%f) do (
            set "line=%%a"
            echo !line! | findstr /r /c:"key=.*" >nul
            if !errorlevel! == 0 (
                for /f "tokens=2 delims==" %%b in ("!line!") do (
                    set "local_key=%%b"
                    set "newUrl=%targetUrl%?key=%%b"
                )
                set "found_key=true"
                goto :end
            )
        )
    )
)

:end
if "%found_key%" == "true" (
    :: Crear un archivo temporal
    set "tempFile=%packageJsonPath%.tmp"

    :: Leer el contenido de package.json y realizar la modificación
    ::powershell -Command "Get-Content '%packageJsonPath%' -Raw | ForEach-Object { $_ -replace [regex]::Escape('%targetUrl%'), '%newUrl%' } | Out-String -NoNewline | Set-Content '%tempFile%'"
    powershell -Command "([IO.File]::ReadAllText('%packageJsonPath%') -replace [regex]::Escape('%targetUrl%'), '%newUrl%') | Set-Content -NoNewline '%tempFile%'"

    :: Reemplazar el archivo original con el archivo modificado
    move /Y "%tempFile%" "%packageJsonPath%"
) else (
    echo Key not found
)
endlocal
