# Emergya Conversation History Skeleton[![standard-readme compliant](https://img.shields.io/badge/readme%20style-standard-brightgreen.svg?style=flat-square)](https://github.com/RichardLitt/standard-readme)
![Logo Emergya](assets/emergya-logo.svg)

## Description

Emergya Conversation History Skeleton. The function of this service is flattening and serializing the request to send to PubSub.

## 📌 Methodologies and Guidelines

Quality Assurance Code (QAC)

* TypeScript, These projects provide templates which include TypeScript support. \
  [NPM TypeScript](https://www.npmjs.com/package/typescript) 
* ESLint, tool for identifying and reporting on patterns found in ECMAScript/JavaScript code. \
  [NPM ESLint](https://www.npmjs.com/package/eslint) \
  [NPM ESLint | Airbnb](https://www.npmjs.com/package/eslint-config-airbnb)
* Jest, delightful JavaScript Testing. \
  [NPM Jest](https://www.npmjs.com/package/jest)
* SuperTest, HTTP assertions made easy via superagent. \
  [NPM SuperTest](https://www.npmjs.com/package/supertest)
* Mozilla, Standard HTTP response status codes. \
  [HTTP Status MOZILLA](https://developer.mozilla.org/es/docs/Web/HTTP/Status)

## 💊 Core Node Modules Libraries

This project is based on the Fastify library as a core for the development of the project structure.
[Fastify](https://www.fastify.io/)

## 🌀 Fastify Lifecycle
[0] → HTTP Request to Fastify endpoint.
[1] ↓ onRequest         (Hook)
[2] ↓ preParsing        (Hook)
[3] ↓ preHandler        (Hook)
[4] ↓ handler           (Reply)
[5] ← HTTP Reply with content and code.
[6] ↓ preSerialization  (Hook)
[7] - onResponse        (Hook)
Following url with the internal lifecycle of Fastify. Lifecycle

## 📐 How to work with this project

You have to do the following steps to be able to work with this project and deploy it in the different Google Cloud environments.

### 1️⃣ Add the environments files
Contact the responsible for the project for provide you of the .env files. Once you have them, add them to the "env" folder.

The complete list of the .env files that you should have in the [env](./env) folder should be:

- .env.local
- .env.qa
- .env.dev
- .env.pre
- .env.pro
- .env.schema

### Create env file with assistant

In env folder, execute: 
```
make
```
And follow the instructions to create a local, dev, qa... .env file

#### Or by using [env schema](./env/.env.schema)

Note: if health-check mode is active, the following lines must be uncommented in [app.yaml](app.yaml)::
```
inbound_services:
- warmup
  automatic_scaling:
  min_instances: 1
  max_instances: 2
  min_idle_instances: 1
```

### 2️⃣ Credentials (If needed)

Add Google Cloud credentials. Otherwise, the default GCP service account will be taken.

Contact the person responsible for the project and he/she will provide you with the "credentials.json" file.

Once you have it, add it to the [env](./env) folder.

### 3️⃣ Install NodeJS Dependences

To build project you must run the next command:

```bash
# Build project
$ npm run build
```

Build command generates a .tgz file of library, if you want to delete the generated files and rebuild, you will use:

```bash
# Clean, build project and install dependencies
$ npm run clean-build
```

#### Possible response codes

401 ( Unauthorized ): check EMERGYA_SERVER_SECURITY_CHECK_PATTERN, it must be empty or incorrect

202 ( Acepted ): Good Request


### 4️⃣ Development
To run the project locally and to develop you will have to execute the following command 
(You will see a message on your terminal with the address and port of the local server):

```
# Development
$npm run start:watch
```

To run the unit tests of this project you will have to execute the following command:

```
# Unit Tests
$npm run test
```

### 5️⃣ App Engine configuration (app.yaml)

The default runtime environment is nodejs16 (runtime).

Set the name of the service to deploy (service). The default service is dispatcher.

Set the entry points (url). These are the entry points for the different services:
* default &rarr; ```/.*```
* dispatcher &rarr; ```/((v1/)?(alexa|dispatcher|whatsapp)|_ah/warmup)?```
* fulfillment &rarr; ```/((v1/)?(fulfillment)|_ah/warmup)?```
* conversationhistory &rarr; ```/((v1/)?(conversation-history)|_ah/warmup)?```
* logger &rarr; ```/((v1/)?(logger)|_ah/warmup)?```

```yaml
# [START runtime]
runtime: nodejs16
service: conversationhistory
instance_class: F1
handlers:
- url: /((v1/)?(conversation-history)|_ah/warmup)?
  script: auto
# [END runtime]
```

## 🚀 How to deploy this project in Google Cloud

To deploy in App Engine, you should execute the next command:

```bash
gcloud app deploy app.yaml --project={PROJECT_NAME} --version={VERSION_NAME}
```

You can also ask the QA team for continuous integration by using Jenkins.


## 📂 Code scaffolding

```
/
├── assets 🌈               # Images Sources.
|   └── emergya-logo        # Emergya Logo
|   |
├── doc
|   ├── api 🚠              # Postman Collection of Api Versions.
|   |   ├── v1              # Version 1
|   |   |   └── example-p.. # Postman Collection.
|   |
|   ├── qac 🔰              # Quality Assurance Code.
|   |   └── README.md       # JS Documentation Standard
|   |
├── env 🔌                  # Configure enviroments deploy.
|   |   └── .env.schema     # Environment Schema
|   |
├── src
|   ├── config              # Generic config
|   ├── health-check        # Health check config
|   ├── tools               # Generic tools
|   ├── v1                  # Version 1
|   |   ├── __mocks__ 👻    # Mocks data for test.
|   |   ├── __tests__ 🚥    # Unit tests.
|   |   ├── middlewares     # Custom middlewares.
|   |   ├── routes          # Custom routes.
|   |   ├── services        # Custom services.
|   |   ├── *               # Version Initiation File.
|   |   └── ...             # ...
|   └── ...   
└── ...
```

## 🚠 API Documentation Endpoints

| Version | URL | File |
| ------- | --- | -----|
|   V1    | v1  | [Postman Collection](doc/api/v1/postman_collection.json) 

To make different test of this project you must change different parameters of environments.


### 🚠 Install Dependencies

To install all dependencies of project you must run the next command:

```bash
# Install dependencies
$ npm i
```
### Build

To build project you must run the next command:

```bash
# Build project
$ npm run build

# Build local project
$ npm run build-local

# Build dev project
$ npm run build-dev

# Build qa project
$ npm run build-qa

# Build pre project
$ npm run build-pre

# Build pro project
$ npm run build-pro
```

Build command generates a .tgz file of library, if you want to delete the generated files and rebuild, you will use:

```bash
# Clean, build project and install dependencies
$ npm run clean-build
```

## 🚠 Main Methods

This project contains one library which implements different abstract classes to make a flatten (through
a schema) and serialize the original request to send to PubSub.

This methods returns basic **KPIs**:

- **date**: AAAA-MM-DD
- **time**: HH:MM:SS
- **categories**: String
- **intent**: String
- **classification**: String
- **userMessage**: String
- **assistantResponse**: String
- **sessionID**: String
- **event**: String
- **latency**: Float
- **channel**: String
- **userID**: String
- **specificAgent**: String
- **agentConfidence**: Float
- **orchestratorAgent**: String
- **orchestratorConfidence**: Float
- **operator**: Boolean

Also, this project contains two different abstract methods to make a custom flattening(through a custom schema) and a custom serialization.
The result will be added to basic flattening and serialization.


## Happy Code

Created with JavaScript, a lot of ❤️ and a few ☕️

#### This README.md file has been written keeping in mind:
- [GitHub Markdown](https://guides.github.com/features/mastering-markdown/)
- [Emoji Cheat Sheet](https://www.webfx.com/tools/emoji-cheat-sheet/)
