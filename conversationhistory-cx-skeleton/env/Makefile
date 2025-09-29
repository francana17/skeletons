all:
	@printf "Creating a .env file...\n";\
	printf "Which environment are you creating the .env file for?\n";\
	PATHFILE=`pwd`;\
	FILENAME=`make -f MakefileCommons --no-print-directory read-string-file-var PATHFILE=$$PATHFILE COMMENT=false`; \
	printf "Step 1: Do you need a logger?\n";\
	EMERGYA_SERVER_LOGGER=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_LOGGER FILENAME=$$FILENAME WRITE=true COMMENT=true  CONTENT="# Set to true or false so the logger will be enable or not"`; \
	if [ $${EMERGYA_SERVER_LOGGER} = "true" ]; then\
		printf "Step 1.1: Do you need to include a security token in the request header for Logger service?\n";\
		EMERGYA_SERVER_LOGGER_SECURITY_CHECK_PATTERN=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_LOGGER_SECURITY_CHECK_PATTERN WRITE=false`; \
		printf "# If we have header control, we define a parameter for followed by what is indicated here'\n# Example EMERGYA_SERVER_LOGGER_SECURITY_CHECK_PATTERN='SERVER_TOKEN_HEADER'\n# and the parameters indicated by the header to be checked should be EMERGYA_SERVER_TOKEN_HEADER_XFROM='xxx'\n" >> $$FILENAME;\
		if [ $${EMERGYA_SERVER_LOGGER_SECURITY_CHECK_PATTERN} = "true" ]; then\
			printf "EMERGYA_SERVER_LOGGER_SECURITY_CHECK_PATTERN='SERVER_TOKEN_HEADER'\n" >> $$FILENAME;\
		else \
			printf "EMERGYA_SERVER_SECURITY_CHECK_PATTERN=\n" >> $$FILENAME;\
		fi; \
		if [ $${EMERGYA_SERVER_LOGGER_SECURITY_CHECK_PATTERN} = "true" ]; then\
			printf "Step 1.1.1: Please, indicate the header token key\n";\
			EMERGYA_SERVER_LOGGER_TOKEN_HEADER_XFROM_KEY=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_TOKEN_HEADER_XFROM_KEY WRITE=false`;\
			printf "Step 1.1.2: Please, indicate the header token value\n";\
			EMERGYA_SERVER_LOGGER_TOKEN_HEADER_XFROM_VALUE=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_TOKEN_HEADER_XFROM_VALUE WRITE=false`;\
			printf "# To be filled if EMERGYA_SERVER_LOGGER_SECURITY_CHECK_PATTERN is not empty\n" >> $$FILENAME;\
			printf "EMERGYA_SERVER_LOGGER_TOKEN_HEADER_XFROM='$$EMERGYA_SERVER_LOGGER_TOKEN_HEADER_XFROM_KEY:$$EMERGYA_SERVER_LOGGER_TOKEN_HEADER_XFROM_VALUE'\n" >> $$FILENAME;\
		fi;\
		printf "Step 1.2: Please, indicate the protocol for logger service ("https://" or "http://")\n";\
        EMERGYA_SERVER_LOGGER_PROTOCOL=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_LOGGER_PROTOCOL WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Protocol for logger service ("https://" or "http://")"`;\
		printf "Step 1.3: please, indicates logger host without 'http/s' and the final '/'. (Example: example.com)\n";\
		EMERGYA_SERVER_LOGGER_HOSTNAME=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_LOGGER_HOSTNAME WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Logger host without 'http/s' and the final '/'. Example: example.com"`;\
		printf "Step 1.4: please, indicates logger path. (Usually: '/v1/logger')\n";\
		EMERGYA_SERVER_LOGGER_PATH=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_LOGGER_PATH WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Logger path. (Usually: '/v1/logger')"`;\
		printf "Step 1.5: please, indicates if you want to show logs on local console.\n";\
		EMERGYA_SERVER_LOGGER_LOCAL=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_LOGGER_LOCAL WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Boolean to show or not Logs or tracks in local console."`;\
		printf "Step 1.6: please, indicates if you want to send logging type to Logger.\n";\
		EMERGYA_SERVER_LOGGER_LOGS=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_LOGGER_LOGS WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Boolean to send or not Logging type to Logger."`;\
		printf "Step 1.7: please, indicates if you want to send tracking type to Logger.\n";\
		EMERGYA_SERVER_LOGGER_TRACKS=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_LOGGER_TRACKS WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Boolean to send or not Tracking type to Logger."`;\
		printf "Step 1.8: please, indicates if you want to send loggins and trackings to BigQuery.\n";\
		EMERGYA_SERVER_LOGGER_BIGQUERY=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_LOGGER_BIGQUERY WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Boolean to send logs and trackings to BQ."`;\
		printf "Step 1.9: please, indicates if you want to add a custom start message on tracking logs. (It's recommended to use a custom message)\n";\
		EMERGYA_SERVER_LOGGER_TRACKING_ACTIVE=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_LOGGER_TRACKING_ACTIVE WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Boolean to show or not a custom start message on tracking logs."`;\
		if [ $${EMERGYA_SERVER_LOGGER_TRACKING_ACTIVE} = "true" ]; then\
			printf "Step 1.9.1: please, indicate which message you want to add at the beginning of the message in log\n";\
			EMERGYA_SERVER_LOGGER_TRACKING_MESSAGE=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_LOGGER_TRACKING_MESSAGE WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# String to concat at the beggining of tracking message."`;\
		fi; \
	fi; \
	printf "\n" >> $$FILENAME;\
	printf "Step 2: Please, indicate the service port\n"; \
	EMERGYA_SERVER_PORT=`make -f MakefileCommons --no-print-directory read-number-var VAR=EMERGYA_SERVER_PORT WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Port to deploy the CH service"`; \
	printf "\n" >> $$FILENAME;\
	printf "Step 3: Do you need to include a security token in the request header?\n";\
	EMERGYA_SERVER_SECURITY_CHECK_PATTERN=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_SECURITY_CHECK_PATTERN WRITE=false`; \
	printf "# If we have header control, we define a parameter for followed by what is indicated here'\n# Example EMERGYA_SERVER_SECURITY_CHECK_PATTERN='SERVER_TOKEN_HEADER'\n# and the parameters indicated by the header to be checked should be EMERGYA_SERVER_TOKEN_HEADER_XFROM='xxx'\n" >> $$FILENAME;\
	if [ $${EMERGYA_SERVER_SECURITY_CHECK_PATTERN} = "true" ]; then\
		printf "EMERGYA_SERVER_SECURITY_CHECK_PATTERN='SERVER_TOKEN_HEADER'\n" >> $$FILENAME;\
	else \
		printf "EMERGYA_SERVER_SECURITY_CHECK_PATTERN=\n" >> $$FILENAME;\
	fi; \
	if [ $${EMERGYA_SERVER_SECURITY_CHECK_PATTERN} = "true" ]; then\
		printf "Step 3.1: Please, indicate the header token key\n";\
		EMERGYA_SERVER_TOKEN_HEADER_XFROM_KEY=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_TOKEN_HEADER_XFROM_KEY WRITE=false`;\
		printf "Step 3.2: Please, indicate the header token value\n";\
		EMERGYA_SERVER_TOKEN_HEADER_XFROM_VALUE=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_TOKEN_HEADER_XFROM_VALUE WRITE=false`;\
		printf "# To be filled if EMERGYA_SERVER_SECURITY_CHECK_PATTERN is not empty\n" >> $$FILENAME;\
		printf "EMERGYA_SERVER_TOKEN_HEADER_XFROM='$$EMERGYA_SERVER_TOKEN_HEADER_XFROM_KEY:$$EMERGYA_SERVER_TOKEN_HEADER_XFROM_VALUE'\n" >> $$FILENAME;\
	fi;\
	printf "\n" >> $$FILENAME;\
	printf "Step 4: Please, indicate whether you need a cloud based conversation history solution or an on-premise one\n";\
	printf "1: google cloud approach including pubsub\n";\
	printf "2: on-premise approach using local anonymizer and elastic search\n";\
	WAY=`make -f MakefileCommons --no-print-directory read-options-var MAX=2 WRITE=false`;\
	printf '# Variable to see if the workflow will be "pubsub" or "elastic"\n' >> $$FILENAME;\
	if [ $${WAY} -eq 1 ]; then\
		EMERGYA_SERVER_WORKFLOW='pubsub';\
		printf "EMERGYA_SERVER_WORKFLOW='$$EMERGYA_SERVER_WORKFLOW'\n" >> $$FILENAME;\
		printf "# Variables block for pubsub workflow\n" >> $$FILENAME;\
		printf "Step 4.1: Please, indicate the google cloud project name to configure pubsub\n";\
		EMERGYA_SERVER_GOOGLE_CLOUD_PROJECT=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_GOOGLE_CLOUD_PROJECT WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Name of the project in gcloud"`;\
		printf "Step 4.2: Please, indicate the local path where the service account file is (for example env/credentials.json)\n";\
		EMERGYA_SERVER_GOOGLE_CLOUD_CREDENTIALS_PATH=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_GOOGLE_CLOUD_CREDENTIALS_PATH WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT='# Path where the credentials (service account) are available. Normally "../../../../../env/credentials.json"'`;\
		printf "Step 4.3: Please, indicate the pubsub topic\n";\
		EMERGYA_SERVER_GOOGLE_CLOUD_PUBSUB_TOPIC=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_GOOGLE_CLOUD_PUBSUB_TOPIC WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# PubSub topic to be used."`;\
	else \
		EMERGYA_SERVER_WORKFLOW='elastic';\
		printf "EMERGYA_SERVER_WORKFLOW='$$EMERGYA_SERVER_WORKFLOW'\n" >> $$FILENAME;\
		printf "# Variables block for the elasticsearch workflow" >> $$FILENAME;\
        printf "Step 4.1: Please, indicate the Elasticsearch host\n";\
		EMERGYA_SERVER_ELASTIC_HOST=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_ELASTIC_HOST WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Host with http/s schema included (ex: https://myelasticsearchhost)"`;\
		printf "Step 4.2: Please, indicate the Elasticsearch port\n";\
		EMERGYA_SERVER_ELASTIC_PORT=`make -f MakefileCommons --no-print-directory read-number-var VAR=EMERGYA_SERVER_ELASTIC_PORT WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Usually: 9200"`; \
		printf "Step 4.3: Please, indicate the Elasticsearch index\n";\
		EMERGYA_SERVER_ELASTIC_INDEX=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_ELASTIC_INDEX WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Index where the data is indexed: conversations"`;\
	fi; \
	printf "Step 5: Do you need Google Analytics\n";\
	printf "\n" >> $$FILENAME;\
	printf "# Analytics 360\n" >> $$FILENAME;\
	EMERGYA_SERVER_ANALYTICS_ENABLED=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_ANALYTICS_ENABLED FILENAME=$$FILENAME WRITE=true COMMENT=true CONTENT="# Set to true or false so the Analytics 360 will be enable or not"`; \
	if [ $${EMERGYA_SERVER_ANALYTICS_ENABLED} = "true" ]; then\
		printf "Step 5.1: Please, indicate the Analytics document host (tid)\n";\
		EMERGYA_SERVER_ANALYTICS_ID=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_ANALYTICS_ID WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Analytics document host (tid)"`;\
		printf "Step 5.2: Please, indicate the Analytics environment (cd21)\n";\
		EMERGYA_SERVER_ANALYTICS_ENVIRONMENT=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_ANALYTICS_ENVIRONMENT WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Analytics environment (cd21)"`;\
		printf "Step 5.3: Please, indicate the Analytics Chatbot name\n";\
		EMERGYA_SERVER_ANALYTICS_CHATBOT_NAME=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_ANALYTICS_CHATBOT_NAME WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Analytics Chatbot name (cd22)"`;\
		printf "Step 5.4: Please, indicate the Analytics Chatbot filter (cd22). (Value provided by the Mapfre analytics team)\n";\
		EMERGYA_SERVER_ANALYTICS_CHATBOT_FILTER=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_ANALYTICS_CHATBOT_FILTER WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# This value is a fixed string '9r78a69t478cccr05ac668223aeer4429', it is needed for the cd22 parameter. (Value provided by the Mapfre analytics team)."`;\
		printf "Step 5.5: Please, indicate the Analytics Chatbot version (cd43). (In case undefined take '1.0')\n";\
		EMERGYA_SERVER_ANALYTICS_CHATBOT_VERSION=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_ANALYTICS_CHATBOT_VERSION WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Used in cd43 parameter, in case undefined take '1.0'"`;\
		printf "Step 5.6: Please, indicate the Analytics region (cd47)\n";\
		EMERGYA_SERVER_ANALYTICS_REGION=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_ANALYTICS_REGION WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Analytics region (cd47)"`;\
		printf "Step 5.7: Please, indicate the Analytics country (cd26)\n";\
		EMERGYA_SERVER_ANALYTICS_COUNTRY=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_ANALYTICS_COUNTRY WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Analytics country (cd26)"`;\
		printf "Step 5.8: Please, indicate the Analytics site marker (cd27)\n";\
		EMERGYA_SERVER_ANALYTICS_SITE_MARKER=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_ANALYTICS_SITE_MARKER WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Analytics site marker (cd27)"`;\
		printf "Step 5.9: Please, indicate the Analytics department responsible (cd28)\n";\
		EMERGYA_SERVER_ANALYTICS_DEPARTMENT_RESPONSIBLE=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_ANALYTICS_DEPARTMENT_RESPONSIBLE WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Analytics department responsible (cd28)"`;\
	fi;\
	printf "\n" >> $$FILENAME;\
	printf "# Custom Anonymization\n" >> $$FILENAME;\
	printf "Step 6: Do you need Anonymization?\n";\
	EMERGYA_SERVER_CUSTOM_ANONYMIZATION_ENABLED=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_CUSTOM_ANONYMIZATION_ENABLED FILENAME=$$FILENAME WRITE=true COMMENT=true CONTENT="# Set to true or false so the Custom anonymization 360 will be enable or not"`; \
	if [ $${EMERGYA_SERVER_CUSTOM_ANONYMIZATION_ENABLED} = "true" ]; then \
		printf "Step 6.1: Do you need to change the languages to anonymize, by default 'es'.\n";\
		EMERGYA_SERVER_CUSTOM_ANONYMIZATION_LANGUAGES=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_CUSTOM_ANONYMIZATION_LANGUAGES WRITE=false`; \
		printf "# Comma-separates strings with languages to anonymize. Relate to names and surnames. By default: 'es'\n" >> $$FILENAME;\
		if [ $${EMERGYA_SERVER_CUSTOM_ANONYMIZATION_LANGUAGES} = "true" ]; then \
			printf "Step 6.1.1: Please, indicate the languages to anonymize. (Comma-separates strings)\n";\
			EMERGYA_SERVER_CUSTOM_ANONYMIZATION_LANGUAGES=`make -f MakefileCommons --no-print-directory read-array-string-var WRITE=true VAR=EMERGYA_SERVER_CUSTOM_ANONYMIZATION_LANGUAGES MAX_LENGTH=3 FILENAME=$$FILENAME COMMENT=false`;\
		else \
			printf "EMERGYA_SERVER_CUSTOM_ANONYMIZATION_LANGUAGES='es'\n" >> $$FILENAME;\
		fi; \
		printf "Step 6.2: Do you need to change the infotypes to anonymize, by default all.\n";\
		EMERGYA_SERVER_CUSTOM_ANONYMIZATION_INFOTYPES=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_CUSTOM_ANONYMIZATION_INFOTYPES WRITE=false`; \
		printf "# Array of infotypes to anonymize. By default [0]\n# ALL = 0, CREDIT_CARD = 1, PHONE_NUMBER = 2, EMAIL = 3, IP = 4, NAME = 5, SURNAME = 6, BANK_ACCOUNT = 7, IDENTITY = 8\n# [0] = [1, 2, 3, 4, 5, 6, 7, 8]\n" >> $$FILENAME;\
		if [ $${EMERGYA_SERVER_CUSTOM_ANONYMIZATION_INFOTYPES} = "true" ]; then \
			printf "Step 6.2.1: Please, indicate the infotypes to anonymize, by default 0.\nAll: 0.\nCREDIT_CARD: 1.\nPHONE_NUMBER: 2.\nEMAIL: 3.\nIP: 4.\nNAME:5.\nSURNAME: 6.\nBANK_ACCOUNT: 7.\nIDENTITY: 8.\n"; \
			EMERGYA_SERVER_CUSTOM_ANONYMIZATION_INFOTYPES=`make -f MakefileCommons --no-print-directory read-array-number-var WRITE=true VAR=EMERGYA_SERVER_CUSTOM_ANONYMIZATION_INFOTYPES FILENAME=$$FILENAME MAX_LENGTH=7 MAX=8 MIN=0 COMMENT=false`; \
		else \
			printf "EMERGYA_SERVER_CUSTOM_ANONYMIZATION_INFOTYPES=[0]\n" >> $$FILENAME;\
		fi; \
		printf "Step 6.3: Do you need to change the KPI's to anonymize, by default 'assistantResponse, userMessage'.\n";\
		EMERGYA_SERVER_CUSTOM_FIELDS=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_CUSTOM_FIELDS WRITE=false`; \
		printf "# Comma-separates strings with fields (KPI's) to be anonymized. By default 'assistantResponse', 'userMessage'\n" >> $$FILENAME;\
		if [ $${EMERGYA_SERVER_CUSTOM_FIELDS} = "true" ]; then \
			printf "Step 6.3.1: Please, indicate KPI name to anonymize\n"; \
			EMERGYA_SERVER_CUSTOM_FIELDS=`make -f MakefileCommons --no-print-directory read-array-string-var WRITE=true VAR=EMERGYA_SERVER_CUSTOM_FIELDS FILENAME=$$FILENAME MAX_LENGTH=8 COMMENT=false`; \
		else \
			printf "EMERGYA_SERVER_CUSTOM_FIELDS='assistantResponse, userMessage'" >> $$FILENAME;\
		fi; \
	fi; \
	printf "Step 7: Do you need a health-checker to keep this service always up?\n";\
	EMERGYA_SERVER_HEALTHCHECK=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_HEALTHCHECK FILENAME=$$FILENAME WRITE=false`; \
	if [ $${EMERGYA_SERVER_HEALTHCHECK} = "true" ]; then\
		printf "\n" >> $$FILENAME;\
		printf "# Health checker (to keep the service always up)\n" >> $$FILENAME;\
		printf "Step 7.1: Please, indicate whether you are going to deploy the service using App Engine or Kubernetes\n1: Kubernetes\n2: GCP App Engine\n";\
		WAY=`make -f MakefileCommons --no-print-directory read-options-var VAR=WAY MAX=2 WRITE=false`; \
		if [ $${WAY} -eq 1 ]; then\
			printf "# If this variable is set to true, the service will always be listening in Kubernetes (health-check mode)\n" >> $$FILENAME;\
			printf "EMERGYA_SERVER_KUBERNETES_HEALTHCHECK='true'" >> $$FILENAME;\
		else \
			printf "# If this variable is set to true, the service will always be listening in App Engine (health-check mode)\n" >> $$FILENAME;\
			printf "EMERGYA_SERVER_APPENGINE_HEALTHCHECK='true'" >> $$FILENAME;\
			printf "===============================================================\nNOTE: The following lines must be uncommented in app.yaml:\ninbound_services:\n  - warmup\nautomatic_scaling:\n  min_instances: 1\n  max_instances: 2\n  min_idle_instances: 1\n===============================================================\n"; \
		fi; \
	fi;\
	printf "\n# Emergya banner logic\n" >> $$FILENAME;\
	printf "Step 8: Do you need to use the banner ip service?\n";\
	EMERGYA_SERVER_BANNER_BY_IP=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_BANNER_BY_IP FILENAME=$$FILENAME WRITE=true COMMENT=true CONTENT="# Enable or disable banner by ip logic"`; \
	if [ $${EMERGYA_SERVER_BANNER_BY_IP} = "true" ]; then\
		EMERGYA_SERVER_MEMORY_ENABLED="true";\
		printf "Step 8.1: Maximum request allowed to make by users\n";\
		EMERGYA_SERVER_BANNER_BY_IP_REQUESTS=`make -f MakefileCommons --no-print-directory read-number-var VAR=EMERGYA_SERVER_BANNER_BY_IP_REQUESTS WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Max request that a user is allowed to make"`; \
		printf "Step 8.2: Time (in seconds) while the ip is saved in MemoryStore in order to count the amount of requests\n";\
		EMERGYA_SERVER_BANNER_BY_IP_TIME=`make -f MakefileCommons --no-print-directory read-number-var VAR=EMERGYA_SERVER_BANNER_BY_IP_TIME WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Time (in seconds) while the ip is saved in MemoryStore in order to count the amount of requests"`; \
	else \
		EMERGYA_SERVER_MEMORY_ENABLED="false";\
	fi;\
	printf "\n" >> $$FILENAME;\
	if [ $${EMERGYA_SERVER_MEMORY_ENABLED} = "false" ]; then\
		printf "Step 9: Do you need to include a memory store?\n";\
		EMERGYA_SERVER_MEMORY_ENABLED=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_MEMORY_ENABLED FILENAME=$$FILENAME WRITE=true COMMENT=true CONTENT="# Flag to know if we do need to have a memory (ex: when the user is authenticated after asking for a private intent)"`; \
	fi; \
	if [ $${EMERGYA_SERVER_MEMORY_ENABLED} = "true" ]; then\
		printf "Step 9: Memory store\n";\
		printf "Memory store needed if you have defined an Ip banner\n";\
		printf "Step 9.1: Please, indicate the memory store host\n";\
		EMERGYA_SERVER_MEMORYSTORE_HOST=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_MEMORYSTORE_HOST WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Host for memory store service."`;\
		printf "Step 9.2: Please, indicate the memory store port\n";\
		EMERGYA_SERVER_MEMORYSTORE_PORT=`make -f MakefileCommons --no-print-directory read-number-var VAR=EMERGYA_SERVER_MEMORYSTORE_PORT WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Port for memory store service"`; \
		printf "Step 9.3: Do you need to include an expiration time for memory store?\n";\
		EMERGYA_SERVER_MEMORYSTORE_EXPIRE_TIME=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_MEMORYSTORE_EXPIRE_TIME WRITE=false`; \
		if [ $${EMERGYA_SERVER_MEMORYSTORE_EXPIRE_TIME} = "true" ]; then\
			printf "Step 9.3.1: Please, indicate the expiration time for memory store\n";\
			EMERGYA_SERVER_MEMORYSTORE_EXPIRE_TIME=`make -f MakefileCommons --no-print-directory read-number-var VAR=EMERGYA_SERVER_MEMORYSTORE_EXPIRE_TIME WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Redis expiration time in seconds."`; \
		else \
			printf "# Redis expiration time in seconds.\n" >> $$FILENAME; \
			printf "EMERGYA_SERVER_MEMORYSTORE_EXPIRE_TIME=\n" >> $$FILENAME; \
		fi; \
		printf "Step 9.4: Do you need to change the file path where the redis configuration is customized? (by default '/config/redis')\n";\
		EMERGYA_SERVER_CUSTOM_REDIS_PATH=`make -f MakefileCommons --no-print-directory read-bool-var VAR=EMERGYA_SERVER_CUSTOM_REDIS_PATH WRITE=false`; \
		if [ $${EMERGYA_SERVER_CUSTOM_REDIS_PATH} = "true" ]; then\
			printf "Step 9.4.1: Please, indicate the local path from src and including the first slash '/' where the redis configuration is going to be customized (there is no need to include .ts at the end)\n";\
			EMERGYA_SERVER_CUSTOM_REDIS_PATH=`make -f MakefileCommons --no-print-directory read-string-var VAR=EMERGYA_SERVER_CUSTOM_REDIS_PATH WRITE=true FILENAME=$$FILENAME COMMENT=true CONTENT="# Location of the redis configuration file (normally and by default /config/redis)."`;\
		else \
			printf "# Location of the redis configuration file (normally and by default /config/redis).\n" >> $$FILENAME; \
			printf "EMERGYA_SERVER_CUSTOM_REDIS_PATH='/config/redis'\n" >> $$FILENAME; \
		fi; \
	fi; \
	printf "The file has been created successfully: $$FILENAME\n"
