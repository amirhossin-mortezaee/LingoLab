' Starts the LingoLab LAN sync hub without a console window.
' Used by the optional Windows Startup shortcut (and safe to run twice).
Option Explicit
Dim sh, fso, root, cmd
Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
root = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName))
sh.CurrentDirectory = root
cmd = "cmd /c set ""LINGOLAB_NO_OPEN=1"" && node """ & root & "\tools\launch.js"""
sh.Run cmd, 0, False
