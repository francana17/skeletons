# Emergya Conversation History Makefile Env Vars [![standard-readme compliant](https://img.shields.io/badge/readme%20style-standard-brightgreen.svg?style=flat-square)](https://github.com/RichardLitt/standard-readme)

![Logo Emergya](../assets/emergya-logo.svg)

## Description

Emergya Conversation History Skeleton enviroment variables

## 📐 How to create enviroment variables

If you want to create a file with the enviroments variables, you have two options:

* Copying and editing .env.schema file.
* Using Makefile.

### 1️⃣ Copying and editing .env.schema file

### 2️⃣ Create env file with assistant

In the env folder inside conversationhistory-skeleton, execute the next command: 
```
make
```
You must follow all the steps that will appear until the end. Then the file with the environment variables will be created.

## ❗ Add new variables
If you need to add new variables, you have to add it into .env.schema and Makefile.

_❗ For internal devs, you should copy Makefile from utils/scripts/Makefile to env folder renamed as MakefileCommons_

For Makefiles, you should use the next functions:

### 📎 read-string-file-var 
 Creates a variable and the file where the variables are going to be save.

> 📄 Creates the variable without comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-string-file-var COMMENT=false`; \
```

> 📝 Creates the variable with comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-string-file-var COMMENT=true CONTENT="# ADD COMMENT HERE"`; \
```
> Parameters:
* **COMMENT** ❗: boolean which indicates if the function is going to write a comment in the env file.

* **CONTENT** (if COMMENT true❕): always between ' " '. String which contains the information about the variable.

> If a parameter includes the symbol ❗ it's required for a correct behavior.

> If a parameter includes the symbol ❕ it's required by another parameter for a correct behavior.
___
### 1️⃣ read-number-var
Creates a numeric variable.

> 🧮 Creates a numeric variable for use in Makefile.
```
`make -f MakefileCommons --no-print-directory read-number-var WRITE=false`; \
```
> 📄 Creates a numeric variable without comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-number-var WRITE=true FILENAME=$$FILENAME VAR=VARIABLENAME COMMENT=false`; \
```

> 📝 Creates a numeric variable with comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-number-var WRITE=true FILENAME=$$FILENAME VAR=VARIABLENAME COMMENT=true CONTENT="# ADD COMMENT HERE"`; \
```
> Parameters:
* **WRITE**❗: boolean which indicates if the function is going save the variable in the env file.

* **FILENAME** (if WRITE is true❕): string with env file name.

* **VAR** (if WRITE is true❕): string with variable name.

* **COMMENT** (if WRITE true❕): boolean which indicates if the function is going to write a comment in the env file.

* **CONTENT** (if COMMENT true❕): always between ' " '. String which contains the information about the variable.

> If a parameter includes the symbol ❗ it's required for a correct behavior.

> If a parameter includes the symbol ❕ it's required by another parameter for a correct behavior.
___
### ✔️/❌ read-bool-var
Creates a boolean variable.

> 🧮 Creates a boolean variable for use in Makefile.
```
`make -f MakefileCommons --no-print-directory read-bool-var WRITE=false`; \
```

> 📄 Creates a boolean variable without comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-bool-var WRITE=true FILENAME=$$FILENAME VAR=VARIABLENAME COMMENT=false`; \
```

> 📝 Creates a boolean variable with comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-bool-var WRITE=true FILENAME=$$FILENAME VAR=VARIABLENAME COMMENT=true CONTENT="# ADD COMMENT HERE"`; \
```
> Parameters:
* **WRITE**❗: boolean which indicates if the function is going save the variable in the env file.

* **FILENAME** (if WRITE is true❕): string with env file name.

* **VAR** (if WRITE is true❕): string with variable name.

* **COMMENT** (if WRITE true❕): boolean which indicates if the function is going to write a comment in the env file.

* **CONTENT** (if COMMENT true❕): always between ' " '. String which contains the information about the variable.

> If a parameter includes the symbol ❗ it's required for a correct behavior.

> If a parameter includes the symbol ❕ it's required by another parameter for a correct behavior.
___
### 🔤 read-string-var
Creates a string variable.

> 🧮 Creates a string variable for use in Makefile.
```
`make -f MakefileCommons --no-print-directory read-string-var WRITE=false`;\
```

> 📄 Creates a string variable without comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-string-var WRITE=true FILENAME=$$FILENAME VAR=VARIABLENAME COMMENT=false`;\
```

> 📝 Creates a string variable with comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-string-var WRITE=true FILENAME=$$FILENAME VAR=VARIABLENAME COMMENT=true CONTENT="# ADD COMMENT HERE"`;\
```
> Parameters:
* **WRITE**❗: boolean which indicates if the function is going save the variable in the env file.

* **FILENAME** (if WRITE is true❕): string with env file name.

* **VAR** (if WRITE is true❕): string with variable name.

* **COMMENT** (if WRITE true❕): boolean which indicates if the function is going to write a comment in the env file.

* **CONTENT** (if COMMENT true❕): always between ' " '. String which contains the information about the variable.

> If a parameter includes the symbol ❗ it's required for a correct behavior.

> If a parameter includes the symbol ❕ it's required by another parameter for a correct behavior.
___
### 🔢 read-option-var
Creates a numeric variable limited with a maximum value.

> 🧮 Creates a numeric variable for use in Makefile.
```
`make -f MakefileCommons --no-print-directory read-options-var WRITE=false MAX=MAXVALUE`; \
```

> 📄 Creates a numeric variable without comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-options-var WRITE=true FILENAME=$$FILENAME MAX=MAXVALUE VAR=VARIABLENAME COMMENT=false`; \
```

> 📝 Creates a numeric variable with comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-options-var WRITE=true FILENAME=$$FILENAME MAX=MAXVALUE VAR=VARIABLENAME COMMENT=true CONTENT="# ADD COMMENT HERE"`; \
```
> Parameters:
* **WRITE**❗: boolean which indicates if the function is going save the variable in the env file.

* **MAX**❗: number that will be the maximum allowed.

* **FILENAME** (if WRITE is true❕): string with env file name.

* **VAR** (if WRITE is true❕): string with variable name.

* **COMMENT** (if WRITE true❕): boolean which indicates if the function is going to write a comment in the env file.

* **CONTENT** (if COMMENT true❕): always between ' " '. String which contains the information about the variable.

> If a parameter includes the symbol ❗ it's required for a correct behavior.

> If a parameter includes the symbol ❕ it's required by another parameter for a correct behavior.
___

### [0️⃣,1️⃣,2️⃣] read-array-number-var
Creates an array with numerics values.

> 🧮 Creates an array of numbers for use in Makefile.
```
`make -f MakefileCommons --no-print-directory read-array-number-var WRITE=false MAX_LENGTH=MAXLENGTH MIN=MINIMUMVALUE MAX=MAXIMUMVALUE`; \
```

> 📄 Creates an array of numbers without comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-array-number-var WRITE=true FILENAME=$$FILENAME MAX_LENGTH=MAXLENGTH MIN=MINIMUMVALUE MAX=MAXIMUMVALUE VAR=VARIABLENAME COMMENT=false`; \
```

> 📝 Creates an array of numbers with comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-array-number-var WRITE=true FILENAME=$$FILENAME MAX_LENGTH=MAXLENGTH MIN=MINIMUMVALUE MAX=MAXIMUMVALUE VAR=VARIABLENAME COMMENT=true CONTENT="# ADD COMMENT HERE"`; \
```
> Parameters:
* **WRITE**❗: boolean which indicates if the function is going save the variable in the env file.

* **MAX_LENGTH**❗: number that indicates the maximum array limit.

* **MAX**❗: number that will be the maximum allowed.

* **MIN**❗: number that will be the minimum allowed.

* **FILENAME** (if WRITE is true❕): string with env file name.

* **VAR** (if WRITE is true❕): string with variable name.

* **COMMENT** (if WRITE true❕): boolean which indicates if the function is going to write a comment in the env file.

* **CONTENT** (if COMMENT true❕): always between ' " '. String which contains the information about the variable.

> If a parameter includes the symbol ❗ it's required for a correct behavior.

> If a parameter includes the symbol ❕ it's required by another parameter for a correct behavior.
___

### [🅰️, 🅱️, 🆑] read-array-string-var
Creates an array with strings values.

> 🧮 Creates an array of strings for use in Makefile.
```
`make -f MakefileCommons --no-print-directory read-array-string-var WRITE=false MAX_LENGTH=MAXLENGTH`: \
```

> 📄 Creates an array of strings without comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-array-string-var WRITE=true FILENAME=$$FILENAME VAR=VARIABLENAME MAX_LENGTH=MAXLENGTH COMMENT=false`; \
```

> 📝 Creates an array of strings with comment in the env file.
```
`make -f MakefileCommons --no-print-directory read-array-string-var WRITE=true FILENAME=$$FILENAME VAR=VARIABLENAME MAX_LENGTH=MAXLENGTH COMMENT=true CONTENT="# ADD COMMENT HERE"`; \
```
> Parameters:
* **WRITE**❗: boolean which indicates if the function is going save the variable in the env file.

* **MAX_LENGTH**❗: number that indicates the maximum array limit.

* **FILENAME** (if WRITE is true❕): string with env file name.

* **VAR** (if WRITE is true❕): string with variable name.

* **COMMENT** (if WRITE true❕): boolean which indicates if the function is going to write a comment in the env file.

* **CONTENT** (if COMMENT true❕): always between ' " '. String which contains the information about the variable.

> If a parameter includes the symbol ❗ it's required for a correct behavior.

> If a parameter includes the symbol ❕ it's required by another parameter for a correct behavior.
___

## Happy Code

Created with JavaScript, a lot of ❤️ and a few ☕️

#### This README.md file has been written keeping in mind:
- [GitHub Markdown](https://guides.github.com/features/mastering-markdown/)
- [Emoji Cheat Sheet](https://www.webfx.com/tools/emoji-cheat-sheet/)

