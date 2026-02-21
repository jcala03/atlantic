# =====================================================
#  MRA — Copia todos los archivos React al proyecto
#  Ejecutar desde la raíz del proyecto Laravel:
#  .\copy-react-files.ps1
# =====================================================

$src = ".\mra-react-files"

Write-Host "Creando carpetas..." -ForegroundColor Cyan

New-Item -ItemType Directory -Force -Path "resources\js\Pages\Auth"       | Out-Null
New-Item -ItemType Directory -Force -Path "resources\js\Pages\Incidents"  | Out-Null
New-Item -ItemType Directory -Force -Path "resources\js\Pages\Admin"      | Out-Null
New-Item -ItemType Directory -Force -Path "resources\js\Pages\Profile"    | Out-Null
New-Item -ItemType Directory -Force -Path "resources\js\Layouts"          | Out-Null

Write-Host "Copiando archivos..." -ForegroundColor Cyan

Copy-Item "$src\AppLayout.jsx"      "resources\js\Layouts\AppLayout.jsx"              -Force
Copy-Item "$src\Dashboard.jsx"      "resources\js\Pages\Dashboard.jsx"                -Force
Copy-Item "$src\Login.jsx"          "resources\js\Pages\Auth\Login.jsx"               -Force
Copy-Item "$src\Register.jsx"       "resources\js\Pages\Auth\Register.jsx"            -Force
Copy-Item "$src\Create.jsx"         "resources\js\Pages\Incidents\Create.jsx"         -Force
Copy-Item "$src\Index-incidents.jsx" "resources\js\Pages\Incidents\Index.jsx"         -Force
Copy-Item "$src\Map.jsx"            "resources\js\Pages\Incidents\Map.jsx"            -Force
Copy-Item "$src\Panel.jsx"          "resources\js\Pages\Incidents\Panel.jsx"          -Force
Copy-Item "$src\Index-admin.jsx"    "resources\js\Pages\Admin\Index.jsx"              -Force
Copy-Item "$src\Edit.jsx"           "resources\js\Pages\Profile\Edit.jsx"             -Force

Write-Host ""
Write-Host "Listo! Todos los archivos copiados correctamente." -ForegroundColor Green
Write-Host "Ejecuta: npm run dev" -ForegroundColor Yellow
