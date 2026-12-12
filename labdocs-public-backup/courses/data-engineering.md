# DATA ENGINEERING

- Source: https://labdocs.atomapps.space/
- Publicly open backup: hidden=false; locked=false
- Group: SnowFlake

## Lab: Project Kickoff

- Lab link (browse): https://learn.snowflake.com/en/courses/OD-ESS-DNGW/

### Module: Set Up DORA!

#### Explanation

<p><span style="color: rgb(0, 0, 0);">DORA (Snowflake's </span><strong>D</strong><span style="color: rgb(0, 0, 0);">iagnostic </span><strong>O</strong><span style="color: rgb(0, 0, 0);">nline </span><strong>R</strong><span style="color: rgb(0, 0, 0);">esults </span><strong>A</strong><span style="color: rgb(0, 0, 0);">ssessor) connects your trial account to various Snowflake systems that keep track of your course progress (including tracking DORA tests) and issue completion badges.</span></p>

#### Flow

```json
[
  {
    "id": "c84d117788",
    "label": "Goto DORA Worksheet",
    "type": "start"
  },
  {
    "id": "5b84d95fcd",
    "label": "Create DORA API",
    "type": "process"
  },
  {
    "id": "42bd0855fa",
    "label": "Create Grader Function",
    "type": "process"
  },
  {
    "id": "541b2aefcc",
    "label": "Test DORA",
    "type": "io"
  },
  {
    "id": "889c1f1015",
    "label": "Verify the results",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Run the API Integration Script:

<p><span style="color: rgb(0, 0, 0);">This allows your trial account to communicate with the external Snowflake systems.</span></p>

```sql
use role accountadmin;

create or replace api integration dora_api_integration
api_provider = aws_api_gateway
api_aws_role_arn = 'arn:aws:iam::321463406630:role/snowflakeLearnerAssumedRole'
enabled = true
api_allowed_prefixes = ('https://awy6hshxy4.execute-api.us-west-2.amazonaws.com/dev/edu_dora');

```

##### 2. Set up the Grader Function

```sql
//This allows your trial account to check your work against an answer key.
create or replace external function util_db.public.grader(
      step varchar
    , passed boolean
    , actual integer
    , expected integer
    , description varchar)
returns variant
api_integration = dora_api_integration 
context_headers = (current_timestamp, current_account, current_statement, current_account_name) 
as 'https://awy6hshxy4.execute-api.us-west-2.amazonaws.com/dev/edu_dora/grader'
; 
```

##### 3. Test the connection

```sql
use role accountadmin;

select util_db.public.grader(step, (actual = expected), actual, expected, description) as graded_results from
(SELECT 
 'DORA_IS_WORKING' as step
 ,(select 123 ) as actual
 ,123 as expected
 ,'Dora is working!' as description
); 
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1786473510469_dngw_dora_working_FervCL2B0.png)

#### Expected output

<p>🧰 Let's Gooooooooo!</p><p>If you get a message saying the GRADER function doesn't exist , check to make sure your role is set to ACCOUNTADMIN in the upper right corner of the worksheet!</p><p>If you still get an error, search for "GRADER" using the search box in the Snowflake Worksheet Picker tab.</p><p>If you still get an error, confirm that you did the steps in the top section to set up the GRADER.</p>

### Module: Game Audience Log Ingestion

#### Explanation

<p><span style="color: rgb(23, 54, 93);"><strong><mark data-color="#ffffff" style="background-color: rgb(255, 255, 255); color: inherit;">GOAL&nbsp; </mark></strong></span><span style="color: rgb(0, 0, 0);"><mark data-color="#ffffff" style="background-color: rgb(255, 255, 255); color: inherit;">Load 250 JSON game-log records from S3, parse every attribute into typed columns, create RAW.LOGS, and pass DNGW01.</mark></span></p>

#### Flow

```json
[
  {
    "id": "a25398285f",
    "label": "Goto Lab Work Sheet",
    "type": "start"
  },
  {
    "id": "80b911006a",
    "label": "Setup 'AGS_GAME_AUDIENCE' DB",
    "type": "process"
  },
  {
    "id": "f74d60c404",
    "label": "Create 'game_logs' Table",
    "type": "process"
  },
  {
    "id": "8ddc262975",
    "label": "Create External Staging (S3)",
    "type": "process"
  },
  {
    "id": "2a8c2d7d40",
    "label": "Create File Format",
    "type": "process"
  },
  {
    "id": "5314f543ec",
    "label": "Query Staging File Data",
    "type": "decision"
  },
  {
    "id": "ebca7fa6f7",
    "label": "Copy to 'game_logs' Table",
    "type": "io"
  },
  {
    "id": "642d833379",
    "label": "Verify Records & Count",
    "type": "decision"
  },
  {
    "id": "d55a93fc53",
    "label": "Parse the JSON Attributes",
    "type": "process"
  },
  {
    "id": "70f7ed2cb2",
    "label": "Create the LOGS View",
    "type": "process"
  },
  {
    "id": "b7a59ccd0c",
    "label": "Validate the view",
    "type": "decision"
  },
  {
    "id": "4a1bf79720",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Create the Project Infrastructure

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Inspect Data » Databases and verify ownership.<br>Expected: AGS_GAME_AUDIENCE and RAW exist, PUBLIC is absent, and both are owned by SYSADMIN.</span></p>

```sql
USE ROLE SYSADMIN;
```

```sql
CREATE DATABASE AGS_GAME_AUDIENCE;
 DROP SCHEMA AGS_GAME_AUDIENCE.PUBLIC;
 CREATE SCHEMA AGS_GAME_AUDIENCE.RAW;
 USE DATABASE AGS_GAME_AUDIENCE;
 USE SCHEMA RAW;


```

##### 2. Create the Raw JSON Table

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Describe the table.<br>Expected: GAME_LOGS has exactly one VARIANT column named RAW_LOG.</span></p>

```text
1. Open Data » Databases » AGS_GAME_AUDIENCE » RAW.
2. Click Create » Table » Standard, THEN open the table code template.
3. Set the table name to GAME_LOGS and create one column: RAW_LOG VARIANT.
4. Create the table using SYSADMIN.

```

```sql
CREATE OR REPLACE TABLE game_logs (
 	raw_log VARIANT
 );
```

##### 3. Create the External Stage using Snowsight interface

<ol><li><p><span style="color: rgb(0, 0, 0);">Open AGS_GAME_AUDIENCE » RAW and click Create » Stage » Amazon S3.</span></p></li><li><p><span style="color: rgb(0, 0, 0);">Stage name: UNI_KISHORE.</span></p></li><li><p><span style="color: rgb(0, 0, 0);">Schema: AGS_GAME_AUDIENCE.RAW.</span></p></li><li><p><span style="color: rgb(0, 0, 0);">URL: s3://uni-kishore.</span></p></li><li><p><span style="color: rgb(0, 0, 0);">Leave authentication disabled and create the stage.</span></p></li></ol><p></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796934484218_uni-kishore_oxcLZ9F2R.png)

```sql
CREATE OR REPLACE STAGE uni_kishore
 URL = 's3://uni-kishore';

 LIST @uni_kishore;
```

##### 4. Create and Test the JSON File Format

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Describe the format and confirm its settings.<br>Expected: TYPE = JSON and STRIP_OUTER_ARRAY = true.</span></p>

```sql
CREATE OR REPLACE FILE FORMAT ff_json_logs
 TYPE = JSON
 STRIP_OUTER_ARRAY = TRUE;
```

```sql
SELECT $1
 FROM @uni_kishore/kickoff
 (FILE_FORMAT => ff_json_logs);
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796934583569_unni-querylog_tzI-s9xBd.png)

##### 5. Load the Kickoff File

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Review COPY results.<br>Expected: The DNGW sample JSON file has status LOADED.</span></p>

```sql
COPY INTO ags_game_audience.raw.game_logs
 FROM @uni_kishore/kickoff
 FILE_FORMAT = (FORMAT_NAME = ff_json_logs);
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796934633803_unikishore-copy_SzFIdKjIRY.png)

```sql
SELECT COUNT(*) AS raw_row_count
 FROM game_logs;

 SELECT raw_log
 FROM game_logs;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796934691970_uni-rawlog-query_J_3bjKssm.png)

##### 6. Parse the JSON Attributes

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Verify the result layout and types.<br>Expected: Five columns and 250 rows. DATETIME_ISO8601 displays as a timestamp; RAW_LOG remains the final column.</span></p>

```sql
SELECT
 	raw_log:agent::TEXT AS agent,
 	raw_log:user_event::TEXT AS user_event,
 	raw_log:user_login::TEXT AS user_login,
     raw_log:datetime_iso8601::TIMESTAMP_NTZ AS datetime_iso8601,
 	raw_log
 FROM game_logs;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796934751534_uni-select_ZlVW3Jsha.png)

##### 7. Create the LOGS View

```sql
CREATE OR REPLACE VIEW logs AS
 SELECT
 	raw_log:agent::TEXT AS agent,
 	raw_log:user_event::TEXT AS user_event,
 	raw_log:user_login::TEXT AS user_login,
     raw_log:datetime_iso8601::TIMESTAMP_NTZ AS datetime_iso8601,
 	raw_log
 FROM game_logs;
```

##### 8. Validate the view

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Confirm the final view is ready for grading.<br>Expected: LOG_COUNT = 250 and VALID_TIMESTAMP_COUNT = 250.</span></p>

```sql
SELECT *
 FROM logs;

 SELECT COUNT(*) AS log_count,
        COUNT_IF(IS_TIMESTAMP_NTZ(TO_VARIANT(datetime_iso8601)))
        	AS valid_timestamp_count
 FROM logs;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796934823034_uni_logscount_R3ytElt4n.png)

#### Expected output

<p><span style="color: rgb(0, 0, 0);"><strong>Run the DORA Check</strong></span></p><table style="width: 590px;"><colgroup><col style="width: 586px;"><col style="width: 25px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The GRADER result reports a pass for DNGW01.</span></p></td><td colspan="1" rowspan="1" colwidth="4"><p><span style="color: rgb(0, 0, 0);">&nbsp;</span></p></td></tr></tbody></table><table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(252, 228, 214);"><p><span style="color: rgb(23, 54, 93);"><strong>DO NOT MODIFY&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Keep the step code, object path, timestamp test, expected value, and description unchanged. Fix LOGS if grading fails.</span></p></td></tr></tbody></table><p></p>

```sql
-- DO NOT EDIT THIS CODE
 SELECT GRADER(step, (actual = expected), actual, expected, description)
    	AS graded_results
 FROM (
 	SELECT
     	'DNGW01' AS step,
     	(
         	SELECT COUNT(*)
         	FROM ags_game_audience.raw.logs
         	WHERE IS_TIMESTAMP_NTZ(TO_VARIANT(datetime_iso8601)) = TRUE
     	) AS actual,
     	250 AS expected,
     	'Project DB and Log File Set Up Correctly' AS description
 );
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1796934907618_DNGW01_dBW2DWdSd.png)

### Module: Evolving JSON Feed & Filtered View

#### Explanation

<p><span style="color: rgb(255, 0, 0);"><strong>Time Zones&nbsp; •&nbsp; Schema-on-Read&nbsp; •&nbsp; Updated Feed&nbsp; •&nbsp; View Replacement</strong></span></p><p><span style="color: rgb(23, 54, 93);"><strong>GOAL&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Load the revised 284-row feed without removing the original 250 rows, update LOGS for IP_ADDRESS, and pass DNGW02.</span></p>

#### Flow

```json
[
  {
    "id": "6512c91e6e",
    "label": "Goto Work Sheet",
    "type": "start"
  },
  {
    "id": "b539269f87",
    "label": "Verify game_logs & logs table records",
    "type": "decision"
  },
  {
    "id": "d19701b967",
    "label": "Verify 'game_logs' Table Structure",
    "type": "decision"
  },
  {
    "id": "4ff56b9c52",
    "label": "Explore Session Time Zones",
    "type": "process"
  },
  {
    "id": "48e63d1221",
    "label": "Verify External Staging",
    "type": "decision"
  },
  {
    "id": "35efe1d47e",
    "label": "Verify 'updated_feed' Data",
    "type": "decision"
  },
  {
    "id": "75c414fb9c",
    "label": "Copy Stage data to 'game_logs' Table",
    "type": "io"
  },
  {
    "id": "b02d3b9c31",
    "label": "Compare the Two JSON Schemas",
    "type": "process"
  },
  {
    "id": "69e23abec2",
    "label": "Replace the LOGS View",
    "type": "process"
  },
  {
    "id": "621cf0ed7f",
    "label": "Validate the filtered view",
    "type": "decision"
  },
  {
    "id": "c66fd7677e",
    "label": "Investigate Prajina’s Test Events",
    "type": "decision"
  },
  {
    "id": "1e788a8846",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Confirm the DNGW01 Starting Point

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Do not continue until lesson 1 is correct.<br>Expected: GAME_LOGS_ROWS = 250; LOGS_VIEW_ROWS = 250; GAME_LOGS has one VARIANT column named RAW_LOG.</span></p>

```sql
USE ROLE SYSADMIN;
 USE DATABASE AGS_GAME_AUDIENCE;
 USE SCHEMA RAW;

 SELECT COUNT(*) AS game_logs_rows FROM game_logs;
 SELECT COUNT(*) AS logs_view_rows FROM logs;
 DESCRIBE TABLE game_logs;

```

##### 2. Explore Session Time Zones

<p><span style="color: rgb(23, 54, 93);"><strong>SESSION SCOPE&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">ALTER SESSION changes only the current worksheet/session. It does not rewrite stored TIMESTAMP_NTZ values.</span></p>

```sql
SELECT CURRENT_TIMESTAMP();

 ALTER SESSION SET TIMEZONE = 'UTC';
 SELECT CURRENT_TIMESTAMP();

 ALTER SESSION SET TIMEZONE = 'Africa/Nairobi';
 SELECT CURRENT_TIMESTAMP();

 ALTER SESSION SET TIMEZONE = 'Pacific/Funafuti';
 SELECT CURRENT_TIMESTAMP();

 ALTER SESSION SET TIMEZONE = 'Asia/Shanghai';
 SELECT CURRENT_TIMESTAMP();

 SHOW PARAMETERS LIKE 'TIMEZONE';


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796935132106_TimeStamp_zxez71AZS.png)

##### 3. Find and Preview the Updated Feed

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Confirm both course folders are present.<br>Expected: KICKOFF contains the old file; UPDATED_FEED contains the new file.</span></p>

```sql
LIST @uni_kishore;
```

##### 4. Preview the new JSON before loading

<p>CHECKPOINT Inspect several objects. Expected: New rows contain ip_address, user_event, user_login, and datetime_iso8601; agent is absent.</p><p>NO TABLE CHANGE GAME_LOGS contains one VARIANT column, so the new JSON structure fits without ALTER TABLE. This is schema-on-read.</p>

```sql
SELECT $1
 FROM @uni_kishore/updated_feed
 (FILE_FORMAT => ff_json_logs);

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796935207964_updated_feed_7Rv7Qg2d4.png)

```sql
COPY INTO ags_game_audience.raw.game_logs
 FROM @uni_kishore/updated_feed
 FILE_FORMAT = (FORMAT_NAME = ff_json_logs);

SELECT COUNT(*) AS total_raw_rows
 FROM game_logs;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796935294033_copyinto-updatedfeed_M5Qd1QHUI.png)

```sql
SELECT
 	raw_log,
 	raw_log:agent::TEXT AS agent,
 	raw_log:ip_address::TEXT AS ip_address,
 	raw_log:user_event::TEXT AS user_event,
 	raw_log:user_login::TEXT AS user_login
 FROM game_logs;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796935357271_Compare_the_Two__BVwc7Rm8-.png)

```sql
CREATE OR REPLACE VIEW logs AS
 SELECT
 	raw_log:ip_address::TEXT AS ip_address,
 	raw_log:user_event::TEXT AS user_event,
 	raw_log:user_login::TEXT AS user_login,
     raw_log:datetime_iso8601::TIMESTAMP_NTZ AS datetime_iso8601,
 	raw_log
 FROM game_logs
 WHERE raw_log:ip_address::TEXT IS NOT NULL;

```

##### 5. Validate the filtered view

<p>CHECKPOINT The view contains only the new schema. Expected: FILTERED_LOG_ROWS = 284; ROWS_WITH_IP = 284; VALID_TIMESTAMPS = 284; AGENT is not a view column.</p>

```sql
SELECT * FROM logs;

 SELECT COUNT(*) AS filtered_log_rows,
    	COUNT_IF(ip_address IS NOT NULL) AS rows_with_ip,
        COUNT_IF(IS_TIMESTAMP_NTZ(TO_VARIANT(datetime_iso8601)))
        	AS valid_timestamps
 FROM logs;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796935448623_iltered_log_rows_quNQlS6f5.png)

```sql
SELECT
 	user_login,
 	user_event,
 	datetime_iso8601,
 	ip_address
 FROM logs
 WHERE user_login ILIKE '%prajina%'
 ORDER BY datetime_iso8601;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796935493853_Investigate_Prajina_KkONgnSOD.png)

#### Expected output

<p><em>Run the DORA Check</em></p>

```sql
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from
(
SELECT
   'DNGW02' as step
   ,( select sum(tally) from(
        select (count(*) * -1) as tally
        from ags_game_audience.raw.logs 
        union all
        select count(*) as tally
        from ags_game_audience.raw.game_logs)     
     ) as actual
   ,250 as expected
   ,'View is filtered' as description
);
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1796935567897_DNGW02_yECeLHier.png)

## Lab: IP Geolocation & Local-Time Enhancement

### Module: IP Geolocation & Local-Time Enhancement - Lab

#### Flow

```json
[
  {
    "id": "ffa6515763",
    "label": "Goto 'Lab' Work Sheet",
    "type": "start"
  },
  {
    "id": "5613a56db9",
    "label": "Verify 'Logs' View",
    "type": "decision"
  },
  {
    "id": "92a3e6e2b1",
    "label": "Create 'ENHANCED' Schema",
    "type": "process"
  },
  {
    "id": "eb9b8c1c3e",
    "label": "Query User Data from 'logs' View",
    "type": "io"
  },
  {
    "id": "8bb49636a2",
    "label": "Test PARSE_IP",
    "type": "process"
  },
  {
    "id": "3b88a43cb5",
    "label": "Goto Marketplace",
    "type": "process"
  },
  {
    "id": "bca7677843",
    "label": "Add 'IPInfo IP Geolocation' Service",
    "type": "process"
  },
  {
    "id": "2f8c395e08",
    "label": "Set 'IPINFO_GEOLOC' to IPINFO Service",
    "type": "process"
  },
  {
    "id": "1b4888f3cb",
    "label": "Test IP-to-Location Joins",
    "type": "decision"
  },
  {
    "id": "d5420f0572",
    "label": "Basic join for all log rows",
    "type": "process"
  },
  {
    "id": "08e0d497d4",
    "label": "Efficient IPInfo-function join",
    "type": "process"
  },
  {
    "id": "f2bdc652ec",
    "label": "Add Local Time and Day Name",
    "type": "process"
  },
  {
    "id": "bf4029b6b4",
    "label": "Add the local weekday",
    "type": "process"
  },
  {
    "id": "cf632a76e5",
    "label": "Create the Time-of-Day Lookup",
    "type": "io"
  },
  {
    "id": "a64f765a2f",
    "label": "Build the Complete Enhanced SELECT",
    "type": "process"
  },
  {
    "id": "850bf0e777",
    "label": "Create LOGS_ENHANCED",
    "type": "io"
  },
  {
    "id": "f068e3b7ea",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Confirm the DNGW02 Starting Point

<p>CHECKPOINT Confirm lesson 2 is complete. Expected: FILTERED_ROWS = 284; LOGS includes IP_ADDRESS and does not include AGENT.</p>

```sql
USE ROLE SYSADMIN;
 USE DATABASE AGS_GAME_AUDIENCE;
 USE SCHEMA RAW;

 SELECT COUNT(*) AS filtered_rows FROM logs;
 DESCRIBE VIEW logs;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796935725863_Confirm_the_DNGW02_g0EGYju8p.png)

##### 2. Create the enhanced layer

```sql
CREATE SCHEMA IF NOT EXISTS AGS_GAME_AUDIENCE.ENHANCED;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796935770704_enhanced_layer_DXzGaEOszy.png)

##### 3. Find and Parse Prajina’s IP Address

<p>CHECKPOINT Copy the headset IP address from Prajina’s login/logout rows. Expected: The course example later uses 100.41.16.160.</p>

```sql
SELECT user_login, user_event, datetime_iso8601, ip_address
 FROM ags_game_audience.raw.logs
 WHERE user_login ILIKE '%praj%'
 ORDER BY datetime_iso8601;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796935808218_Parse_Prajinas_IP_Address_toRDf1h0y.png)

##### 4. Test PARSE_IP

```sql
SELECT PARSE_IP('100.41.16.160', 'inet') AS parsed_ip,
    	PARSE_IP('100.41.16.160', 'inet'):host AS host,
    	PARSE_IP('100.41.16.160', 'inet'):family AS family,
    	PARSE_IP('100.41.16.160', 'inet'):ipv4 AS ipv4_integer;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796935876509_Test_PARSE_IP_KgzZ6UUWZ.png)

##### 5. Add the IPInfo Marketplace Listing

<p>1. Change your role to ACCOUNTADMIN.</p><p>2. Open Marketplace and search for <span style="color: rgb(153, 0, 255);">IPInfo IP Geolocation Training/Education Sample</span> .</p><p>3. Open the IPInfo listing and click Get or Get for Free.</p><p>4. Set the database name to <span style="color: rgb(153, 0, 255);">IPINFO_GEOLOC</span> and owner as <span style="color: rgb(153, 0, 255);">SYSADMIN</span> .</p><p>5. Go to database explorer and open IPINFO_GEOLOC Database</p><p>6. in workspace , run the query to verify data is loaded from , IP Geolocation Training/Education Sample service,</p><p>SELECT * FROM IPINFO_GEOLOC.DEMO.LOCATION LIMIT 100;</p><p>8. When ready, select Query Data, then switch back to SYSADMIN.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796936027510_IPInfo_Marketplace_w5lFfQYhq.png)

![](https://ik.imagekit.io/atominc/labdocs/steps/1796936145224_IPINFO_GEOLOC_get_s2Zsm_QKf.png)

```sql
SELECT * FROM IPINFO_GEOLOC.DEMO.LOCATION LIMIT 100;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796936233422_IPINFO_GEOLOC.DEMO.LOCATION_r2rIKeSv9.png)

##### 6. Test IP-to-Location Joins

```sql
SELECT start_ip, end_ip, start_ip_int, end_ip_int,
    	city, region, country, timezone
 FROM IPINFO_GEOLOC.DEMO.LOCATION
 WHERE PARSE_IP('100.41.16.160', 'inet'):ipv4
   	BETWEEN start_ip_int AND end_ip_int;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796936285964_Test_IP-to-Location_Joins_i014dzbql.png)

##### 7. Basic join for all log rows

```sql
SELECT logs.*, loc.city, loc.region, loc.country, loc.timezone
 FROM AGS_GAME_AUDIENCE.RAW.LOGS logs
 JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
   ON PARSE_IP(logs.ip_address, 'inet'):ipv4
  	BETWEEN loc.start_ip_int AND loc.end_ip_int;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796936336157_Basic_join_for_all_log_rows_v416gk5aD.png)

##### 8. Efficient IPInfo-function join

```sql
SELECT logs.ip_address, logs.user_login, logs.user_event,
    	logs.datetime_iso8601, loc.city, loc.region,
    	loc.country, loc.timezone
 FROM AGS_GAME_AUDIENCE.RAW.LOGS logs
 JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
   ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(logs.ip_address) = loc.join_key
 AND IPINFO_GEOLOC.PUBLIC.TO_INT(logs.ip_address)
  	BETWEEN loc.start_ip_int AND loc.end_ip_int;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796936429722_Efficient_IPInfo-function_join_M1lpy7waL.png)

##### 9. Add Local Time and Day Name

<p>Convert UTC to each gamer’s local time</p>

```sql
SELECT logs.ip_address, logs.user_login, logs.user_event,
    	logs.datetime_iso8601, loc.city, loc.region,
    	loc.country, loc.timezone,
    	CONVERT_TIMEZONE('UTC', loc.timezone, logs.datetime_iso8601)
        	AS game_event_ltz
 FROM AGS_GAME_AUDIENCE.RAW.LOGS logs
 JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
   ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(logs.ip_address) = loc.join_key
  AND IPINFO_GEOLOC.PUBLIC.TO_INT(logs.ip_address)
  	BETWEEN loc.start_ip_int AND loc.end_ip_int;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796936505661_Add_Local_Time_and_Day_Name_CLB_mUPpW.png)

##### 10. Add the local weekday

```sql
SELECT logs.ip_address, logs.user_login, logs.user_event,
    	logs.datetime_iso8601, loc.city, loc.region,
    	loc.country, loc.timezone,
    	CONVERT_TIMEZONE('UTC', loc.timezone, logs.datetime_iso8601)
        	AS game_event_ltz,
    	DAYNAME(game_event_ltz) AS dow_name
 FROM AGS_GAME_AUDIENCE.RAW.LOGS logs
 JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
   ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(logs.ip_address) = loc.join_key
  AND IPINFO_GEOLOC.PUBLIC.TO_INT(logs.ip_address)
  	BETWEEN loc.start_ip_int AND loc.end_ip_int;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796936579456_Add_the_local_weekday_vFhIVgGxB.png)

##### 11. Create the Time-of-Day Lookup

```sql
USE ROLE SYSADMIN;
 USE DATABASE AGS_GAME_AUDIENCE;
 USE SCHEMA RAW;

 CREATE OR REPLACE TABLE time_of_day_lu (
 	hour NUMBER,
 	tod_name VARCHAR(25)
 );

 INSERT INTO time_of_day_lu VALUES
 (6,'Early morning'), (7,'Early morning'), (8,'Early morning'),
 (9,'Mid-morning'), (10,'Mid-morning'),
 (11,'Late morning'), (12,'Late morning'),
 (13,'Early afternoon'), (14,'Early afternoon'),
 (15,'Mid-afternoon'), (16,'Mid-afternoon'),
 (17,'Late afternoon'), (18,'Late afternoon'),
 (19,'Early evening'), (20,'Early evening'),
 (21,'Late evening'), (22,'Late evening'), (23,'Late evening'),
 (0,'Late at night'), (1,'Late at night'), (2,'Late at night'),
 (3,'Toward morning'), (4,'Toward morning'), (5,'Toward morning');

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796936641794_Create_the_Time-of-Day_Lookup_jHaIv1m3L.png)

##### 12. Build the Complete Enhanced SELECT

```sql
SELECT
 	logs.ip_address,
 	logs.user_login AS gamer_name,
 	logs.user_event AS game_event_name,
 	logs.datetime_iso8601 AS game_event_utc,
 	loc.city,
 	loc.region,
 	loc.country,
 	loc.timezone AS gamer_ltz_name,
 	CONVERT_TIMEZONE('UTC', loc.timezone, logs.datetime_iso8601)
     	AS game_event_ltz,
 	DAYNAME(game_event_ltz) AS dow_name,
 	lu.tod_name
 FROM AGS_GAME_AUDIENCE.RAW.LOGS logs
 JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
   ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(logs.ip_address) = loc.join_key
  AND IPINFO_GEOLOC.PUBLIC.TO_INT(logs.ip_address)
  	BETWEEN loc.start_ip_int AND loc.end_ip_int
 JOIN AGS_GAME_AUDIENCE.RAW.TIME_OF_DAY_LU lu
   ON HOUR(CONVERT_TIMEZONE('UTC', loc.timezone, logs.datetime_iso8601))
  	= lu.hour;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796936714956_Build_the_Complete_Enhanced_SELECT_W_-34b-XP.png)

##### 13. Create LOGS_ENHANCED with CTAS

```sql
CREATE OR REPLACE TABLE AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED AS
 SELECT
 	logs.ip_address,
 	logs.user_login AS gamer_name,
 	logs.user_event AS game_event_name,
 	logs.datetime_iso8601 AS game_event_utc,
 	loc.city,
 	loc.region,
 	loc.country,
 	loc.timezone AS gamer_ltz_name,
 	CONVERT_TIMEZONE('UTC', loc.timezone, logs.datetime_iso8601)
     	AS game_event_ltz,
 	DAYNAME(game_event_ltz) AS dow_name,
 	lu.tod_name
 FROM AGS_GAME_AUDIENCE.RAW.LOGS logs
 JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
 ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(logs.ip_address) = loc.join_key
  AND IPINFO_GEOLOC.PUBLIC.TO_INT(logs.ip_address)
  	BETWEEN loc.start_ip_int AND loc.end_ip_int
 JOIN AGS_GAME_AUDIENCE.RAW.TIME_OF_DAY_LU lu
   ON HOUR(CONVERT_TIMEZONE('UTC', loc.timezone, logs.datetime_iso8601))
  	= lu.hour;

```

#### Expected output

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p>

```sql
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from
(
  SELECT
   'DNGW03' as step
   ,( select count(*) 
      from ags_game_audience.enhanced.logs_enhanced
      where dow_name = 'Sat'
      and tod_name = 'Early evening'   
      and gamer_name like '%prajina'
     ) as actual
   ,2 as expected
   ,'Playing the game on a Saturday evening' as description
); 
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1796936788222_DNGW03_GmBHuSIvK.png)

## Lab: PIPELINE - ETL , ELT

### Module: Idempotent MERGE Task

#### Explanation

<p><span style="color: rgb(23, 54, 93);"><strong>GOAL&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Productionize the enhanced-log load with a scheduled MERGE task that inserts each event only once, then pass DNGW04.</span></p>

#### Flow

```json
[
  {
    "id": "130d18f746",
    "label": "Confirm the DNGW03 Starting Point",
    "type": "start"
  },
  {
    "id": "d341f90185",
    "label": "Understand Full Refresh and Create a Backup",
    "type": "start"
  },
  {
    "id": "2210ade92c",
    "label": "Test MERGE Matching Logic",
    "type": "process"
  },
  {
    "id": "d213426de4",
    "label": "Build and Test the Idempotent Insert MERGE",
    "type": "process"
  },
  {
    "id": "6d153c1001",
    "label": "Create a Simple Scheduled Task",
    "type": "process"
  },
  {
    "id": "5db5e8d0ff",
    "label": "Grant Task Execution and Fix Ownership",
    "type": "process"
  },
  {
    "id": "6e4c5a5403",
    "label": "Replace the Task with the Final MERGE",
    "type": "process"
  },
  {
    "id": "1e202ef6e4",
    "label": "Execute and Verify the Task",
    "type": "decision"
  },
  {
    "id": "dd71e4c9cc",
    "label": "Optional New-Row Test",
    "type": "decision"
  },
  {
    "id": "949c937844",
    "label": "DORA Check",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Confirm the DNGW03 Starting Point

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The enhanced table must exist and contain legitimate IP values.<br>Expected: ENHANCED_ROWS is greater than 0; INVALID_IPS = 0.</span></p>

```sql
USE ROLE SYSADMIN;
 USE WAREHOUSE COMPUTE_WH;

 SELECT COUNT(*) AS enhanced_rows
 FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;

 SELECT COUNT(*) AS invalid_ips
 FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED
 WHERE ip_address ILIKE 'Hey,%';
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796936881912_INVALID_IPS_XdNDaZ_Qk.png)

##### 2. Understand Full Refresh and Create a Backup

```sql
-- Reference pattern. Do not run unless deliberately rebuilding.
 TRUNCATE TABLE AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;

 INSERT INTO AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED
 SELECT logs.ip_address,
    	logs.user_login AS gamer_name,
    	logs.user_event AS game_event_name,
    	logs.datetime_iso8601 AS game_event_utc,
    	loc.city, loc.region, loc.country,
    	loc.timezone AS gamer_ltz_name,
        CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601)
        	AS game_event_ltz,
    	DAYNAME(game_event_ltz) AS dow_name,
    	tod.tod_name
 FROM AGS_GAME_AUDIENCE.RAW.LOGS logs
 JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
   ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(logs.ip_address)=loc.join_key
  AND IPINFO_GEOLOC.PUBLIC.TO_INT(logs.ip_address)
  	BETWEEN loc.start_ip_int AND loc.end_ip_int
 JOIN AGS_GAME_AUDIENCE.RAW.TIME_OF_DAY_LU tod
   ON HOUR(CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601))
  	= tod.hour;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796937006525_truncate_and_reload_G1S8eNz8p6.png)

```sql
CREATE OR REPLACE TABLE AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED_BU
 CLONE AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;
```

##### 3. Test MERGE Matching Logic

<p><strong>DESTRUCTIVE DEMO</strong> — The update below intentionally overwrites IP addresses. Run it only after creating <code>LOGS_ENHANCED_BU</code>, then immediately restore.</p><p><strong>CHECKPOINT</strong> — The destructive test has been repaired. Expected: <code>INVALID_IPS = 0</code>.</p>

```sql
MERGE INTO AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED e
USING AGS_GAME_AUDIENCE.RAW.LOGS r
ON r.user_login = e.gamer_name
AND r.datetime_iso8601 = e.game_event_utc
AND r.user_event = e.game_event_name
WHEN MATCHED THEN UPDATE SET ip_address = 'Hey, I updated matching rows!';
```

```sql
CREATE OR REPLACE TABLE AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED
CLONE AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED_BU;

SELECT COUNT(*) AS invalid_ips
FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED
WHERE ip_address ILIKE 'Hey,%';
```

##### 4. Build and Test the Idempotent Insert MERGE

```sql
MERGE INTO AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED e
 USING (
 	SELECT logs.ip_address,
        	logs.user_login AS gamer_name,
        	logs.user_event AS game_event_name,
        	logs.datetime_iso8601 AS game_event_utc,
        	loc.city, loc.region, loc.country,
        	loc.timezone AS gamer_ltz_name,
            CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601)
            	AS game_event_ltz,
        	DAYNAME(game_event_ltz) AS dow_name,
        	tod.tod_name
 	FROM AGS_GAME_AUDIENCE.RAW.LOGS logs
 	JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
   	ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(logs.ip_address)=loc.join_key
  	AND IPINFO_GEOLOC.PUBLIC.TO_INT(logs.ip_address)
      	BETWEEN loc.start_ip_int AND loc.end_ip_int
 	JOIN AGS_GAME_AUDIENCE.RAW.TIME_OF_DAY_LU tod
   	ON HOUR(CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601))
      	= tod.hour
 ) r
 ON  r.gamer_name = e.gamer_name
 AND r.game_event_utc = e.game_event_utc
 AND r.game_event_name = e.game_event_name
 WHEN NOT MATCHED THEN INSERT (
 	ip_address, gamer_name, game_event_name, game_event_utc,
 	city, region, country, gamer_ltz_name, game_event_ltz,
 	dow_name, tod_name
 ) VALUES (
 	r.ip_address, r.gamer_name, r.game_event_name, r.game_event_utc,
 	r.city, r.region, r.country, r.gamer_ltz_name, r.game_event_ltz,
 	r.dow_name, r.tod_name
 );


```

```sql
SELECT COUNT(*) AS before_count
 FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796937269873_Idempotency_test_AmZg-YH4O.png)

```sql
 SELECT COUNT(*) AS after_count
 FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785082056101_Screenshot_2026-07-26_213658_c-SNgV-29.png)

##### 5. Create a Simple Scheduled Task

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Inspect the task. New tasks begin suspended.<br>Expected: RAW.LOAD_LOGS_ENHANCED exists, schedule is 5 minutes, state is suspended.</span></p>

```sql
USE ROLE SYSADMIN;

 CREATE OR REPLACE TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED
 WAREHOUSE = COMPUTE_WH
 SCHEDULE = '5 minute'
 AS
 SELECT 'hello';

```

```sql
SHOW TASKS LIKE 'LOAD_LOGS_ENHANCED'
 IN SCHEMA AGS_GAME_AUDIENCE.RAW;

 DESCRIBE TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796937379982_TASK_AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED_-37S5CETs.png)

![](https://ik.imagekit.io/atominc/labdocs/steps/1785082188699_Screenshot_2026-07-26_213911_ER5jF6s5Q.png)

##### 6. Grant Task Execution and Fix Ownership

<p><span style="color: rgb(23, 54, 93);"><strong>OWNERSHIP&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The task owner needs privileges on every referenced object. The course commonly fails when RAW.LOGS was accidentally created under ACCOUNTADMIN.</span></p><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">In Snowsight, confirm RAW.LOGS and RAW.LOAD_LOGS_ENHANCED are owned by SYSADMIN.</span></p>

```sql
USE ROLE ACCOUNTADMIN;

 GRANT EXECUTE TASK ON ACCOUNT TO ROLE SYSADMIN;

 -- Run only if LOGS is not owned by SYSADMIN.
 GRANT OWNERSHIP ON VIEW AGS_GAME_AUDIENCE.RAW.LOGS
 TO ROLE SYSADMIN
 COPY CURRENT GRANTS;

 USE ROLE SYSADMIN;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785082308633_Screenshot_2026-07-26_214131_h_aRExjug.png)

##### 7. Replace the Task with the Final MERGE

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">DESCRIBE TASK shows a MERGE definition and SYSADMIN ownership.</span></p>

```sql
CREATE OR REPLACE TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED
 WAREHOUSE = COMPUTE_WH
 SCHEDULE = '5 minute'
 AS
 MERGE INTO AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED e
 USING (
 	SELECT logs.ip_address,
        	logs.user_login AS gamer_name,
        	logs.user_event AS game_event_name,
        	logs.datetime_iso8601 AS game_event_utc,
        	loc.city, loc.region, loc.country,
        	loc.timezone AS gamer_ltz_name,
            CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601)
            	AS game_event_ltz,
        	DAYNAME(game_event_ltz) AS dow_name,
        	tod.tod_name
 	FROM AGS_GAME_AUDIENCE.RAW.LOGS logs
 	JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
   	ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(logs.ip_address)=loc.join_key
  	AND IPINFO_GEOLOC.PUBLIC.TO_INT(logs.ip_address)
      	BETWEEN loc.start_ip_int AND loc.end_ip_int
 	JOIN AGS_GAME_AUDIENCE.RAW.TIME_OF_DAY_LU tod
   	ON HOUR(CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601))
      	= tod.hour
 ) r
 ON  r.gamer_name = e.gamer_name
 AND r.game_event_utc = e.game_event_utc
 AND r.game_event_name = e.game_event_name
 WHEN NOT MATCHED THEN INSERT (
 	ip_address, gamer_name, game_event_name, game_event_utc,
 	city, region, country, gamer_ltz_name, game_event_ltz,
 	dow_name, tod_name
 ) VALUES (
 	r.ip_address, r.gamer_name, r.game_event_name, r.game_event_utc,
 	r.city, r.region, r.country, r.gamer_ltz_name, r.game_event_ltz,
 	r.dow_name, r.tod_name
 );


```

##### 8. Execute and Verify the Task

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">At least one task-history row reports successful completion.<br>Expected: STATE = SUCCEEDED and ERROR_MESSAGE is empty.</span></p>

```sql
USE ROLE SYSADMIN;

 EXECUTE TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED;

 -- Wait briefly for completion, then check history.
 SELECT name, state, scheduled_time, completed_time, error_message
 FROM TABLE(AGS_GAME_AUDIENCE.INFORMATION_SCHEMA.TASK_HISTORY(
 	TASK_NAME => 'LOAD_LOGS_ENHANCED',
 	RESULT_LIMIT => 10
 ))
 ORDER BY scheduled_time DESC;


```

```sql
SELECT COUNT(*) AS count_before FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;
 EXECUTE TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED;
 SELECT COUNT(*) AS count_after FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;


```

##### 9. Optional New-Row Test

<p><span style="color: rgb(23, 54, 93);"><strong>SAMPLE LIMITATION&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The free IPInfo share may not contain the fake IP, so the row might not enrich. Cleanup both RAW and ENHANCED tables regardless.</span></p>

```sql
INSERT INTO AGS_GAME_AUDIENCE.RAW.GAME_LOGS
 SELECT PARSE_JSON('{"datetime_iso8601":"2025-01-01 00:00:00.000",
  "ip_address":"196.197.196.255", "user_event":"fake event",
  "user_login":"fake user"}');

 EXECUTE TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED;

 SELECT * FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED
 WHERE gamer_name = 'fake user';

 DELETE FROM AGS_GAME_AUDIENCE.RAW.GAME_LOGS
 WHERE raw_log LIKE '%fake user%';

 DELETE FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED
 WHERE gamer_name = 'fake user';


```

#### Expected output

<p><span style="color: rgb(0, 0, 0);"><strong>Run the DORA Check</strong></span></p><table style="width: 587px;"><colgroup><col style="width: 587px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="587" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The GRADER result reports a pass for DNGW04.<br>Expected: The task exists and TASK_HISTORY contains at least one run.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="587" style="background-color: rgb(252, 228, 214);"><p><span style="color: rgb(23, 54, 93);"><strong>DO NOT MODIFY&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Keep the step, task name, history function, expected value, and description unchanged.</span></p></td></tr></tbody></table><p></p>

```sql
SELECT GRADER(step, (actual = expected), actual, expected, description)
    	AS graded_results
 FROM (
 	SELECT
     	'DNGW04' AS step,
     	(
         	SELECT COUNT(*) / IFF(COUNT(*) = 0, 1, COUNT(*))
         	FROM TABLE(AGS_GAME_AUDIENCE.INFORMATION_SCHEMA.TASK_HISTORY(
             	TASK_NAME => 'LOAD_LOGS_ENHANCED'
         	))
     	) AS actual,
     	1 AS expected,
     	'Task exists and has been run at least once' AS description
 );


```

![](https://ik.imagekit.io/atominc/labdocs/modules/1796937605781_DNGW04_t9ppvW4aG.png)

### Module: We Have a Pipeline!

#### Explanation

<p>In this lab, we will build an automated data pipeline in Snowflake to continuously ingest, process, and enrich game activity data stored as JSON files. The pipeline uses an external stage to access incoming files, a raw table and parsing view to prepare the data, and a <code>MERGE</code> operation to load enriched records into the final table. Snowflake serverless tasks are then connected as a task graph so that new files are loaded every five minutes and processed automatically. The lab also includes resource monitoring, task-history validation, and a DORA check to confirm that the pipeline executes successfully according to its schedule.</p>

#### Flow

```json
[
  {
    "id": "92573a0b8a",
    "label": "Goto Lab Worksheet",
    "type": "start"
  },
  {
    "id": "bf2c671f53",
    "label": "Verify Previous Tasks & Data",
    "type": "decision"
  },
  {
    "id": "487cced32f",
    "label": "Create External Staging",
    "type": "process"
  },
  {
    "id": "9dc3eb869c",
    "label": "Refresh & Verify Staging Data",
    "type": "decision"
  },
  {
    "id": "0d5a1ee8a1",
    "label": "Create 'PL_GAME_LOGS' Table",
    "type": "process"
  },
  {
    "id": "00cf32f354",
    "label": "Copy Data to 'PL_GAME_LOGS' Table",
    "type": "io"
  },
  {
    "id": "1c0d61f89e",
    "label": "Create 'GET_NEW_FILES' Task",
    "type": "process"
  },
  {
    "id": "4c7ebb78dd",
    "label": "Execute 'GET_NEW_FILES' Task",
    "type": "io"
  },
  {
    "id": "5aa9f15f0f",
    "label": "Create 'PL_LOGS' Table & Add Data",
    "type": "process"
  },
  {
    "id": "ff89590026",
    "label": "Verify 'PL_LOGS' Row Count",
    "type": "decision"
  },
  {
    "id": "39ba50b28e",
    "label": "Point the MERGE Pipeline at PL_LOGS",
    "type": "process"
  },
  {
    "id": "4b86b5d9d4",
    "label": "Create 'PIPELINE_DAILY_RM' Resource Moniter",
    "type": "process"
  },
  {
    "id": "67025b898b",
    "label": "Test the Two-Task Pipeline",
    "type": "process"
  },
  {
    "id": "9b1ed01a5f",
    "label": "Grant Task Privilege to 'SYSADMIN'",
    "type": "process"
  },
  {
    "id": "94e7b3c045",
    "label": "Create 'GET_NEW_FILES' with Ingestion",
    "type": "io"
  },
  {
    "id": "2c4480854d",
    "label": "Create 'LOAD_LOGS_ENHANCED' with Ingestion",
    "type": "io"
  },
  {
    "id": "9853265539",
    "label": "Resume & Verify Tasks",
    "type": "decision"
  },
  {
    "id": "d4d5276179",
    "label": "Verify scheduled history",
    "type": "decision"
  },
  {
    "id": "7a7708878a",
    "label": "Wait for Task Execution",
    "type": "process"
  },
  {
    "id": "5773c69db5",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Confirm DNGW04 and Set Context

<p>This code sets the active role to <code>SYSADMIN</code> and selects the <code>AGS_GAME_AUDIENCE</code> database and <code>RAW</code> schema as the working context. It then verifies whether the <code>LOAD_LOGS_ENHANCED</code> task exists and checks the current number of records available in the <code>LOGS_ENHANCED</code> table. This confirms that the previous lab setup has been completed successfully before building the new pipeline.</p>

```sql
USE ROLE SYSADMIN;
 
 USE DATABASE AGS_GAME_AUDIENCE;
 USE SCHEMA RAW;

 SHOW TASKS LIKE 'LOAD_LOGS_ENHANCED' IN SCHEMA AGS_GAME_AUDIENCE.RAW;
 SELECT COUNT(*) FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796937770427_Confirm_DNGW04_and_Set_Context_qpZilZGQX.png)

##### 2. Create the Pipeline Stage

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The stage lists JSON files whose names follow logs_&lt;range&gt;_0_0_0.json. The number varies by UTC time of day.</span></p><p><span style="color: rgb(23, 54, 93);"><strong><mark data-color="#b6d7a8" style="background-color: rgb(182, 215, 168); color: inherit;">MIDNIGHT RESET&nbsp; </mark></strong></span><span style="color: rgb(0, 0, 0);"><mark data-color="#b6d7a8" style="background-color: rgb(182, 215, 168); color: inherit;">The course bucket is cleared at midnight UTC and then receives a new 10-row file every five minutes. Row/file counts will vary.</mark></span></p><p>This code creates an external stage named <code>UNI_KISHORE_PIPELINE</code> that connects Snowflake to the specified Amazon S3 bucket. Directory table support is enabled so Snowflake can maintain information about the files stored in the stage. The stage is refreshed to retrieve the latest file metadata, and the <code>LIST</code> command displays the JSON files currently available in the bucket.</p>

```sql
CREATE OR REPLACE STAGE AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE
 URL = 's3://uni-kishore-pipeline'
 DIRECTORY = (ENABLE = TRUE);

 ALTER STAGE AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE REFRESH;

 LIST @AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796937876064_pipe_stage_SGs4MNYDR.png)

##### 3. Create the Pipeline Raw Table and COPY

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">PL_GAME_LOGS has one VARIANT column named RAW_LOG and starts empty.</span></p>

```sql
CREATE OR REPLACE TABLE AGS_GAME_AUDIENCE.RAW.PL_GAME_LOGS
 LIKE AGS_GAME_AUDIENCE.RAW.GAME_LOGS;

 DESCRIBE TABLE AGS_GAME_AUDIENCE.RAW.PL_GAME_LOGS;
```

```sql
COPY INTO AGS_GAME_AUDIENCE.RAW.PL_GAME_LOGS
 FROM @AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE
 FILE_FORMAT = (FORMAT_NAME = AGS_GAME_AUDIENCE.RAW.FF_JSON_LOGS);
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796937944496_load_all_stage_files_-En7w--mc.png)

##### 4. Create and Test GET_NEW_FILES

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">A manual run succeeds and new files, if present, are added to PL_GAME_LOGS.</span></p><p><span style="color: rgb(23, 54, 93);"><strong>INTERMEDIATE VERSION&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The final task will be changed to serverless and five minutes later in this manual.</span></p>

```sql
CREATE OR REPLACE TASK AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES
 
 SCHEDULE = '10 minute'
 AS
 COPY INTO AGS_GAME_AUDIENCE.RAW.PL_GAME_LOGS
 FROM @AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE

```

```sql
EXECUTE TASK AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES;

 SELECT name, state, error_message
 FROM TABLE(AGS_GAME_AUDIENCE.INFORMATION_SCHEMA.TASK_HISTORY(
 	TASK_NAME => 'GET_NEW_FILES', RESULT_LIMIT => 10
 ))
 ORDER BY scheduled_time DESC;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796938084877_task_Manual_test_VlX5J7Sq6.png)

##### 5. Create the PL_LOGS Parsing View

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">PL_LOGS parses the pipeline table and returns IP_ADDRESS, USER_EVENT, USER_LOGIN, DATETIME_ISO8601, and RAW_LOG.</span></p>

```sql
CREATE OR REPLACE VIEW AGS_GAME_AUDIENCE.RAW.PL_LOGS AS
 SELECT
 	raw_log:ip_address::TEXT AS ip_address,
 	raw_log:user_event::TEXT AS user_event,
 	raw_log:user_login::TEXT AS user_login,
     raw_log:datetime_iso8601::TIMESTAMP_NTZ AS datetime_iso8601,
 	raw_log
 FROM AGS_GAME_AUDIENCE.RAW.PL_GAME_LOGS
 WHERE raw_log:ip_address::TEXT IS NOT NULL;

 SELECT COUNT(*) AS pl_logs_rows FROM AGS_GAME_AUDIENCE.RAW.PL_LOGS;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796938148622_PL_LOGS_Parsing_9BXz5EX-f.png)

##### 6. Point the MERGE Pipeline at PL_LOGS

<p><span style="color: rgb(23, 54, 93);"><strong><mark data-color="#ffffff" style="background-color: rgb(255, 255, 255); color: inherit;">SOURCE CHANGE&nbsp; </mark></strong></span><span style="color: rgb(0, 0, 0);"><mark data-color="#ffffff" style="background-color: rgb(255, 255, 255); color: inherit;">Only the source view changes from RAW.LOGS to </mark></span><a target="_blank" rel="noopener noreferrer nofollow" href="http://RAW.PL"><span style="color: rgb(0, 0, 0);"><mark data-color="#ffffff" style="background-color: rgb(255, 255, 255); color: inherit;">RAW.PL</mark></span></a><span style="color: rgb(0, 0, 0);"><mark data-color="#ffffff" style="background-color: rgb(255, 255, 255); color: inherit;">_LOGS. The target remains ENHANCED.LOGS_ENHANCED.</mark></span></p>

```sql
MERGE INTO AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED e
 USING (
 	SELECT logs.ip_address,
        	logs.user_login AS gamer_name,
        	logs.user_event AS game_event_name,
        	logs.datetime_iso8601 AS game_event_utc,
        	loc.city, loc.region, loc.country,
        	loc.timezone AS gamer_ltz_name,
            CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601)
            	AS game_event_ltz,
        	DAYNAME(game_event_ltz) AS dow_name,
        	tod.tod_name
 	FROM AGS_GAME_AUDIENCE.RAW.PL_LOGS logs
 	JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
   	ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(logs.ip_address)=loc.join_key
  	AND IPINFO_GEOLOC.PUBLIC.TO_INT(logs.ip_address)
      	BETWEEN loc.start_ip_int AND loc.end_ip_int
 	JOIN AGS_GAME_AUDIENCE.RAW.TIME_OF_DAY_LU tod
   	ON HOUR(CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601))
      	= tod.hour
 ) r
 ON  r.gamer_name=e.gamer_name
 AND r.game_event_utc=e.game_event_utc
 AND r.game_event_name=e.game_event_name
 WHEN NOT MATCHED THEN INSERT (
  ip_address,gamer_name,game_event_name,game_event_utc,city,region,country,
  gamer_ltz_name,game_event_ltz,dow_name,tod_name
 ) VALUES (
  r.ip_address,r.gamer_name,r.game_event_name,r.game_event_utc,r.city,
  r.region,r.country,r.gamer_ltz_name,r.game_event_ltz,r.dow_name,r.tod_name
 );

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796938221673_MERGE_Pipeline_at_PL_LOGS_ZEZY_6H1Cm.png)

##### 7. Create a Daily Resource Monitor

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">PIPELINE_DAILY_RM has a daily quota of one credit and is assigned to COMPUTE_WH.</span></p><p></p><p><span style="color: rgb(23, 54, 93);"><strong>COST SAFETY&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Always suspend learning tasks when finished. If the monitor stops work for the day, increase the quota deliberately only when more lab time is needed.</span></p>

```sql
USE ROLE ACCOUNTADMIN;

 CREATE OR REPLACE RESOURCE MONITOR PIPELINE_DAILY_RM
 WITH CREDIT_QUOTA = 1
 FREQUENCY = DAILY
 START_TIMESTAMP = IMMEDIATELY
 TRIGGERS ON 100 PERCENT DO SUSPEND_IMMEDIATE;

 ALTER WAREHOUSE COMPUTE_WH
 SET RESOURCE_MONITOR = PIPELINE_DAILY_RM;

 USE ROLE SYSADMIN;


```

##### 8. Test the Two-Task Pipeline

<p><span style="color: rgb(23, 54, 93);"><strong>TEMPORARY SCHEDULES&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">At this intermediate stage, both tasks may have independent schedules. The final design makes LOAD_LOGS_ENHANCED dependent on GET_NEW_FILES.</span></p>

```sql
TRUNCATE TABLE AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;

 ALTER TASK AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES RESUME;
 ALTER TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED RESUME;


```

```sql
LIST @AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE;
 SELECT COUNT(*) AS raw_rows FROM AGS_GAME_AUDIENCE.RAW.PL_GAME_LOGS;
 SELECT COUNT(*) AS parsed_rows FROM AGS_GAME_AUDIENCE.RAW.PL_LOGS;
 SELECT COUNT(*) AS enhanced_rows FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;


```

##### 9. Grant Serverless Privilege

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">SYSADMIN can create and operate serverless tasks.</span></p><p><span style="color: rgb(23, 54, 93);"><strong>SERVERLESS SETTING&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">USER_TASK_MANAGED_INITIAL_WAREHOUSE_SIZE replaces WAREHOUSE. Never specify both in the same task.</span></p>

```sql
USE ROLE ACCOUNTADMIN;
 GRANT EXECUTE MANAGED TASK ON ACCOUNT TO ROLE SYSADMIN;
 USE ROLE SYSADMIN;
```

##### 10. Create the Final Serverless Task Graph

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Task graph: GET_NEW_FILES → LOAD_LOGS_ENHANCED. Both are serverless and owned by SYSADMIN.</span></p>

```sql
CREATE OR REPLACE TASK AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES
 SCHEDULE = '5 minute'
 USER_TASK_MANAGED_INITIAL_WAREHOUSE_SIZE = 'XSMALL'
 AS
 COPY INTO AGS_GAME_AUDIENCE.RAW.PL_GAME_LOGS
 FROM @AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE
 FILE_FORMAT = (FORMAT_NAME = AGS_GAME_AUDIENCE.RAW.FF_JSON_LOGS);


```

```sql
CREATE OR REPLACE TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED
 USER_TASK_MANAGED_INITIAL_WAREHOUSE_SIZE = 'XSMALL'
 AFTER AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES
 AS
 MERGE INTO AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED e
 USING (
  SELECT logs.ip_address, logs.user_login AS gamer_name,
     	logs.user_event AS game_event_name,
     	logs.datetime_iso8601 AS game_event_utc,
         loc.city,loc.region,loc.country,loc.timezone AS gamer_ltz_name,
         CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601)
         	AS game_event_ltz,
     	DAYNAME(game_event_ltz) AS dow_name,tod.tod_name
  FROM AGS_GAME_AUDIENCE.RAW.PL_LOGS logs
  JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
    ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(logs.ip_address)=loc.join_key
   AND IPINFO_GEOLOC.PUBLIC.TO_INT(logs.ip_address)
   	BETWEEN loc.start_ip_int AND loc.end_ip_int
  JOIN AGS_GAME_AUDIENCE.RAW.TIME_OF_DAY_LU tod
    ON HOUR(CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601))
   	=tod.hour
 ) r
 ON r.gamer_name=e.gamer_name AND r.game_event_utc=e.game_event_utc
 AND r.game_event_name=e.game_event_name
 WHEN NOT MATCHED THEN INSERT
 (ip_address,gamer_name,game_event_name,game_event_utc,city,region,country,
  gamer_ltz_name,game_event_ltz,dow_name,tod_name)
 VALUES
 (r.ip_address,r.gamer_name,r.game_event_name,r.game_event_utc,r.city,
  r.region,r.country,r.gamer_ltz_name,r.game_event_ltz,r.dow_name,r.tod_name);


```

##### 11. Resume in Dependency Order

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Both tasks show Started. GET_NEW_FILES has a schedule; LOAD_LOGS_ENHANCED shows its predecessor.</span></p>

```sql
-- Resume child first, then root.
 ALTER TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED RESUME;
 ALTER TASK AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES RESUME;

 SHOW TASKS IN SCHEMA AGS_GAME_AUDIENCE.RAW;


```

##### 12. Check scheduled history

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">At least one GET_NEW_FILES row has STATE = SUCCEEDED and SCHEDULED_FROM = SCHEDULE.</span></p>

```sql
SELECT name,state,scheduled_from,scheduled_time,completed_time,error_message
 FROM TABLE(AGS_GAME_AUDIENCE.INFORMATION_SCHEMA.TASK_HISTORY(
 	TASK_NAME => 'GET_NEW_FILES', RESULT_LIMIT => 20
 ))
 ORDER BY scheduled_time DESC;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796938432572_Check_scheduled_history_PegmbIwQh.png)

##### 13. wait for 10 minutes

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">WAIT FOR DORA&nbsp; </mark></strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">Do not use only EXECUTE TASK. Wait at least one five-minute cycle until GET_NEW_FILES shows a SUCCEEDED run with SCHEDULED_FROM = SCHEDULE.</mark></span></p>

#### Expected output

<p><span style="color: rgb(0, 0, 0);"><strong>Run the DORA Check</strong></span></p><table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The GRADER result reports a pass for DNGW05.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(244, 177, 131);"><p><span style="color: rgb(23, 54, 93);"><strong>AFTER PASSING&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Suspend both tasks when you finish learning to conserve credits.</span></p></td></tr></tbody></table><p></p>

```sql
SELECT GRADER(step, (actual = expected), actual, expected, description)
    	AS graded_results
 FROM (
 	SELECT
     	'DNGW05' AS step,
     	(
         	SELECT MAX(tally)
         	FROM (
             	SELECT CASE
                 	WHEN scheduled_from = 'SCHEDULE' AND state = 'SUCCEEDED'
                 	THEN 1 ELSE 0
             	END AS tally
             	FROM TABLE(AGS_GAME_AUDIENCE.INFORMATION_SCHEMA.TASK_HISTORY(
                 	TASK_NAME => 'GET_NEW_FILES'
             	))
         	)
     	) AS actual,
     	1 AS expected,
     	'Task succeeds from schedule' AS description
 );


```

![](https://ik.imagekit.io/atominc/labdocs/modules/1796938725168_DNGW05_xz98WuZcy.png)

### Module: Time to Set Up YOUR Snowpipe!

#### Explanation

<h2>Step-by-Step Explanation and Expected Output</h2><p>This lab creates a complete automated data pipeline using <strong>Snowpipe, Streams, Tasks, JSON parsing, and MERGE operations</strong>. New JSON files are automatically loaded into a raw table, detected through a CDC stream, enriched with location details, and transferred into the enhanced table</p>

#### Flow

```json
[
  {
    "id": "fd76df21a5",
    "label": "Goto 'Lab' Worksheet",
    "type": "start"
  },
  {
    "id": "8373fa8b8c",
    "label": "Verify DNGW05",
    "type": "decision"
  },
  {
    "id": "06817fbae8",
    "label": " Preview Metadata & Parsed JSON",
    "type": "process"
  },
  {
    "id": "efe060acd6",
    "label": "Create 'ED_PIPELINE_LOGS' Table",
    "type": "process"
  },
  {
    "id": "c84ba8f0b4",
    "label": "Copy Data to 'ED_PIPELINE_LOGS'",
    "type": "io"
  },
  {
    "id": "b4519bc028",
    "label": "Suspend old Tasks",
    "type": "process"
  },
  {
    "id": "a90b9611e8",
    "label": "Create 'PIPE_GET_NEW_FILES' Pipe",
    "type": "process"
  },
  {
    "id": "0e0038899e",
    "label": "Start the Pipe",
    "type": "process"
  },
  {
    "id": "969360b33d",
    "label": "Verify Pipe Activity",
    "type": "decision"
  },
  {
    "id": "416b872cca",
    "label": "Truncate 'LOGS_ENHANCED' Table",
    "type": "process"
  },
  {
    "id": "18a8ac99a3",
    "label": "Merge LOGS_ENHANCED Table",
    "type": "io"
  },
  {
    "id": "e80f303aae",
    "label": "Create 'ED_CDC_STREAM' Stream",
    "type": "process"
  },
  {
    "id": "edc6b041de",
    "label": "Merge only changed rows",
    "type": "io"
  },
  {
    "id": "b09e47f785",
    "label": "Create the Conditional CDC Task",
    "type": "process"
  },
  {
    "id": "a7caaa6ef9",
    "label": "Confirm End-to-End Data Flow",
    "type": "decision"
  },
  {
    "id": "3905ac22f6",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Confirm DNGW05 and Set Context

<p><span style="color: rgb(23, 54, 93);"><strong>STARTING STATE&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">PIPE_GET_NEW_FILES normally does not exist yet. An empty SHOW result is expected before pipe creation.</span></p><p>This step prepares the Snowflake worksheet by selecting the required role, warehouse, database, and schema.</p><ul><li><p><code>USE ROLE SYSADMIN</code> selects the system administrator role.</p></li><li><p><code>USE WAREHOUSE COMPUTE_WH</code> selects the warehouse used to execute queries.</p></li><li><p><code>USE DATABASE AGS_GAME_AUDIENCE</code> sets the working database.</p></li><li><p><code>USE SCHEMA RAW</code> selects the raw data schema.</p></li><li><p><code>SHOW PIPES</code> checks whether <code>PIPE_GET_NEW_FILES</code> already exists.</p></li></ul><p>At this stage, the pipe normally does not exist because it will be created later in the lab.</p>

```sql
USE ROLE SYSADMIN;
 USE WAREHOUSE COMPUTE_WH;
 USE DATABASE AGS_GAME_AUDIENCE;
 USE SCHEMA RAW;

 SHOW PIPES LIKE 'PIPE_GET_NEW_FILES'
 IN SCHEMA AGS_GAME_AUDIENCE.RAW;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796939371333_Confirm_DNGW05_and_start_for_6_I9XWghrqa.png)

##### 2. Preview Metadata and Parsed JSON

<p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The query reads staged JSON without a parsing view and includes filename, file-row number, and load time.</span></p><p>This query previews the JSON files available in the external stage before loading them into a table.</p><p>The query extracts both Snowflake-generated metadata and values stored inside the JSON records.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796939427483_Preview_Metadata_HzxnoJTFu.png)

```sql
SELECT
 	METADATA$FILENAME AS log_file_name,
 	METADATA$FILE_ROW_NUMBER AS log_file_row_id,
 	CURRENT_TIMESTAMP(0) AS load_ltz,
     GET($1,'datetime_iso8601')::TIMESTAMP_NTZ AS datetime_iso8601,
 	GET($1,'user_event')::TEXT AS user_event,
 	GET($1,'user_login')::TEXT AS user_login,
 	GET($1,'ip_address')::TEXT AS ip_address
 FROM @AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE
 (FILE_FORMAT => 'AGS_GAME_AUDIENCE.RAW.FF_JSON_LOGS');


```

##### 3. Create ED_PIPELINE_LOGS

<table style="width: 611px;"><colgroup><col style="width: 586px;"><col style="width: 25px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(234, 243, 245);"><p><span style="color: rgb(23, 54, 93);"><strong>EXPLICIT TYPES&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">CTAS would create very large VARCHAR columns. The</span></p><p><span style="color: rgb(0, 0, 0);">explicit definition keeps filenames/logins/IPs at 100 characters and USER_EVENT at 25.</span></p><p></p><p>This step creates the raw destination table that will receive the JSON records loaded through Snowpipe.</p><p>The columns are explicitly defined instead of creating the table through CTAS. Explicit definitions prevent Snowflake from creating unnecessarily large <code>VARCHAR</code> columns.</p><p>The table stores:</p><ul><li><p>Source filename</p></li><li><p>Source row number</p></li><li><p>Load timestamp</p></li><li><p>Event timestamp</p></li><li><p>User event</p></li><li><p>User login</p></li><li><p>IP address</p></li></ul></td><td colspan="1" rowspan="1" colwidth="25"><p><span style="color: rgb(0, 0, 0);">&nbsp;</span></p></td></tr></tbody></table><p></p>

```sql
CREATE OR REPLACE TABLE AGS_GAME_AUDIENCE.RAW.ED_PIPELINE_LOGS (
 	log_file_name VARCHAR(100),
 	log_file_row_id NUMBER(18,0),
 	load_ltz TIMESTAMP_LTZ(0),
 	datetime_iso8601 TIMESTAMP_NTZ(9),
 	user_event VARCHAR(25),
 	user_login VARCHAR(100),
 	ip_address VARCHAR(100)
 );


```

##### 4. Test the improved COPY INTO

<p><span style="color: rgb(0, 0, 0);"><strong><mark data-color="#b6d7a8" style="background-color: rgb(182, 215, 168); color: inherit;">CHECKPOINT&nbsp; </mark></strong><mark data-color="#b6d7a8" style="background-color: rgb(182, 215, 168); color: inherit;">ED_PIPELINE_LOGS contains parsed columns and source-file metadata.</mark></span></p><p></p><p>This step manually loads the staged JSON data into <code>ED_PIPELINE_LOGS</code>.</p><p>The <code>COPY INTO</code> command:</p><ol><li><p>Reads JSON files from the <code>UNI_KISHORE_PIPELINE</code> stage.</p></li><li><p>Extracts each required JSON property.</p></li><li><p>Adds source-file metadata.</p></li><li><p>Inserts the parsed values into the raw pipeline table.</p></li></ol><p>This manual test confirms that the same loading logic intended for Snowpipe works correctly before automating it.</p>

```sql
COPY INTO AGS_GAME_AUDIENCE.RAW.ED_PIPELINE_LOGS
 FROM (
  SELECT METADATA$FILENAME,
     	METADATA$FILE_ROW_NUMBER,
     	CURRENT_TIMESTAMP(0),
         GET($1,'datetime_iso8601')::TIMESTAMP_NTZ,
     	GET($1,'user_event')::TEXT,
     	GET($1,'user_login')::TEXT,
     	GET($1,'ip_address')::TEXT
  FROM @AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE
 )
 FILE_FORMAT=(FORMAT_NAME=AGS_GAME_AUDIENCE.RAW.FF_JSON_LOGS);
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796939487992_improved_COPY_INTO_PWtV7orLa.png)

##### 5. Stop the Old Polling Pipeline

<p><span style="color: rgb(23, 54, 93);"><strong>WHY&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">GET_NEW_FILES is replaced by Snowpipe. LOAD_LOGS_ENHANCED is temporarily stopped while its source changes, then later replaced by a CDC task.</span></p><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">SHOW TASKS reports both old tasks suspended.</span></p><p></p><p></p><p>This step suspends the two existing scheduled tasks:</p><ul><li><p><code>GET_NEW_FILES</code></p></li><li><p><code>LOAD_LOGS_ENHANCED</code></p></li></ul><p>The old <code>GET_NEW_FILES</code> task uses scheduled polling to search for new files. It is no longer needed because Snowpipe will automatically detect and ingest incoming files.</p><p><code>LOAD_LOGS_ENHANCED</code> is also temporarily suspended because its source and processing method will be changed later to use CDC.</p><h3></h3><p></p>

```sql
ALTER TASK AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES SUSPEND;
 ALTER TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED SUSPEND;
```

##### 6. Create the Auto-Ingest Snowpipe

```sql
CREATE OR REPLACE PIPE AGS_GAME_AUDIENCE.RAW.PIPE_GET_NEW_FILES
 AUTO_INGEST = TRUE
 AWS_SNS_TOPIC = 'arn:aws:sns:us-west-2:321463406630:dngw_topic'
 AS
 COPY INTO AGS_GAME_AUDIENCE.RAW.ED_PIPELINE_LOGS
 FROM (
  SELECT METADATA$FILENAME,
     	METADATA$FILE_ROW_NUMBER,
     	CURRENT_TIMESTAMP(0),
        GET($1,'datetime_iso8601')::TIMESTAMP_NTZ,
     	 GET($1,'user_event')::TEXT,
     	 GET($1,'user_login')::TEXT,
     	 GET($1,'ip_address')::TEXT
  FROM @AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE
 )
 FILE_FORMAT=(FORMAT_NAME=AGS_GAME_AUDIENCE.RAW.FF_JSON_LOGS);


```

<p>This is the central step of the lab. It creates the Snowpipe named <code>PIPE_GET_NEW_FILES</code>.</p><p>Important configurations include:</p><ul><li><p><code>AUTO_INGEST = TRUE</code> enables event-driven file loading.</p></li><li><p><code>AWS_SNS_TOPIC</code> connects Snowpipe to the specified AWS SNS topic.</p></li><li><p>The <code>COPY INTO</code> statement defines how new JSON files must be parsed and loaded.</p></li><li><p>The destination table is <code>ED_PIPELINE_LOGS</code>.</p></li></ul><p>When a new file arrives in the connected storage location, an event is sent through AWS SNS. Snowpipe receives that notification and automatically loads the file.</p>

##### 7. Start/check the pipe

<p>CHECKPOINT&nbsp; Inspect PIPE_STATUS.</p><p>Expected: executionState = RUNNING.</p><p>IF STALLED&nbsp; Run ALTER PIPE AGS_GAME_AUDIENCE.RAW.PIPE_GET_NEW_FILES REFRESH; to queue eligible existing files, then recheck status.</p><p>The first command ensures that Snowpipe execution is not paused.</p><p>The second command uses SYSTEM$PIPE_STATUS to inspect the current operational state of the pipe.</p><p>PARSE_JSON converts the returned pipe-status text into a JSON object, making properties such as executionState easier to inspect.</p><p>When the pipe is working correctly, its execution state should be RUNNING.</p>

```sql
ALTER PIPE AGS_GAME_AUDIENCE.RAW.PIPE_GET_NEW_FILES
 SET PIPE_EXECUTION_PAUSED = FALSE;

 SELECT PARSE_JSON(SYSTEM$PIPE_STATUS(
  'AGS_GAME_AUDIENCE.RAW.PIPE_GET_NEW_FILES')) AS pipe_status;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796939597125_staret_and_check_the_pipe_xWlIXQD43.png)

##### 8. Verify Continuous Pipe Activity

<p></p><p>CHECKPOINT&nbsp; New course files are processed by PIPE_GET_NEW_FILES. ED_RAW_ROWS should climb as files arrive.</p><p>This step verifies that Snowpipe is actively loading files.</p><p>ALTER PIPE ... REFRESH queues eligible existing files that Snowpipe has not previously loaded.</p><p>COUNT(*) checks the number of rows inside ED_PIPELINE_LOGS.</p><p>COPY_HISTORY shows the recent file-loading history for the table.</p><p>The copy history helps verify which files were loaded, when they were loaded, and whether the loading operation succeeded.</p>

```sql
ALTER PIPE AGS_GAME_AUDIENCE.RAW.PIPE_GET_NEW_FILES REFRESH;

 SELECT COUNT(*) AS ed_raw_rows
 FROM AGS_GAME_AUDIENCE.RAW.ED_PIPELINE_LOGS;

 SELECT *
 FROM TABLE(AGS_GAME_AUDIENCE.INFORMATION_SCHEMA.COPY_HISTORY(
 	TABLE_NAME => 'AGS_GAME_AUDIENCE.RAW.ED_PIPELINE_LOGS',
 	START_TIME => DATEADD('hour',-2,CURRENT_TIMESTAMP())
 ))
 ORDER BY last_load_time DESC;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796939655038_Verify_Continuous_Pipe_Activity_QrJu-jgls.png)

##### 9. Transitional Task: Read ED_PIPELINE_LOGS

<p></p><p>CHECKPOINT&nbsp; The new task definition reads ED_PIPELINE_LOGS and has no AFTER GET_NEW_FILES dependency.</p><p></p><p>This step temporarily recreates LOAD_LOGS_ENHANCED so that it reads data from the newly created ED_PIPELINE_LOGS table. First, the existing enhanced table is emptied using TRUNCATE TABLE.</p><p>The task then runs every five minutes and performs a MERGE operation.</p><p></p><p>During the merge:</p><ol><li><p>Raw event data is read from ED_PIPELINE_LOGS.</p></li><li><p>The IP address is matched with the IPInfo location table.</p></li><li><p>City, region, country, and timezone are retrieved.</p></li><li><p>UTC event time is converted into the user’s local timezone.</p></li><li><p>The day name is calculated.</p></li><li><p>The event is matched with the time-of-day lookup table.</p></li><li><p>Records not already present are inserted into LOGS_ENHANCED.</p></li><li><p>The MERGE condition helps prevent duplicate records.</p></li></ol><p></p>

```sql
TRUNCATE TABLE AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;

 CREATE OR REPLACE TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED
 USER_TASK_MANAGED_INITIAL_WAREHOUSE_SIZE='XSMALL'
 SCHEDULE='5 minute'
 AS
 MERGE INTO AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED e
 USING (
  SELECT logs.ip_address,logs.user_login AS gamer_name,
     	logs.user_event AS game_event_name,
     	logs.datetime_iso8601 AS game_event_utc,
         loc.city,loc.region,loc.country,loc.timezone AS gamer_ltz_name,
         CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601)
         	AS game_event_ltz,
     	DAYNAME(game_event_ltz) AS dow_name,tod.tod_name
  FROM AGS_GAME_AUDIENCE.RAW.ED_PIPELINE_LOGS logs
  JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
   ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(logs.ip_address)=loc.join_key
  AND IPINFO_GEOLOC.PUBLIC.TO_INT(logs.ip_address)
  	BETWEEN loc.start_ip_int AND loc.end_ip_int
  JOIN AGS_GAME_AUDIENCE.RAW.TIME_OF_DAY_LU tod
   ON HOUR(CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601))=tod.hour
 ) r
 ON r.gamer_name=e.gamer_name AND r.game_event_utc=e.game_event_utc
 AND r.game_event_name=e.game_event_name
 WHEN NOT MATCHED THEN INSERT
 (ip_address,gamer_name,game_event_name,game_event_utc,city,region,country,
  gamer_ltz_name,game_event_ltz,dow_name,tod_name)
 VALUES
 (r.ip_address,r.gamer_name,r.game_event_name,r.game_event_utc,r.city,
  r.region,r.country,r.gamer_ltz_name,r.game_event_ltz,r.dow_name,r.tod_name);


```

##### 10. Create the CDC Stream

<p></p><p>CHECKPOINT&nbsp; The stream exists. HAS_CHANGES may initially be FALSE and becomes TRUE after Snowpipe inserts new rows.</p><p>OFFSET BEGINS NOW&nbsp; A newly created stream tracks changes after its starting offset. Existing table rows do not automatically appear as new changes.</p><p>This step creates the stream ED_CDC_STREAM on the ED_PIPELINE_LOGS table.</p><p>A Snowflake stream tracks changes made to its source table. In this lab, it is used to identify newly inserted raw event records.</p><p>The stream begins tracking changes from the moment it is created. Rows already present in ED_PIPELINE_LOGS before stream creation are not automatically treated as new changes.</p><p>SYSTEM$STREAM_HAS_DATA checks whether unconsumed changes are currently available.</p>

```sql
CREATE OR REPLACE STREAM AGS_GAME_AUDIENCE.RAW.ED_CDC_STREAM
 ON TABLE AGS_GAME_AUDIENCE.RAW.ED_PIPELINE_LOGS;

 SHOW STREAMS LIKE 'ED_CDC_STREAM'
 IN SCHEMA AGS_GAME_AUDIENCE.RAW;

 SELECT SYSTEM$STREAM_HAS_DATA(
  'AGS_GAME_AUDIENCE.RAW.ED_CDC_STREAM') AS has_changes;


```

##### 11. Inspect and Manually Consume the Stream

<p></p><p>WAIT IF EMPTY&nbsp; Confirm PIPE_GET_NEW_FILES is RUNNING and wait for a new five-minute file. Do not recreate the stream while waiting.</p><p></p><p>This step checks the contents of the CDC stream.</p><p>The first query displays the new rows recorded by the stream. Along with the table columns, Snowflake streams normally provide metadata columns such as:</p><p>METADATA$ACTION</p><p>METADATA$ISUPDATE</p><p>METADATA$ROW_ID</p><p>The second query checks whether the stream contains unconsumed changes.</p><p>When the stream is empty, the learner should confirm that Snowpipe is running and wait for another file to arrive. The stream should not be recreated because doing so resets its tracking offset.</p>

```sql
SELECT * FROM AGS_GAME_AUDIENCE.RAW.ED_CDC_STREAM;
 SELECT SYSTEM$STREAM_HAS_DATA(
  'AGS_GAME_AUDIENCE.RAW.ED_CDC_STREAM');


```

##### 12. Merge only changed rows

<p></p><p>CHECKPOINT&nbsp; After a successful committed MERGE, processed stream rows disappear and the stream offset advances.</p><p>This step manually processes only the rows available in ED_CDC_STREAM.</p><p>Instead of scanning the entire ED_PIPELINE_LOGS table, the query reads only newly changed records captured by the stream.</p><p>The records are enriched with:</p><p>City</p><p>Region</p><p>Country</p><p>Timezone</p><p>Local event time</p><p>Day name</p><p>Time-of-day category</p><p>The MERGE inserts only records that do not already exist in LOGS_ENHANCED.</p><p>After the merge completes successfully and commits, the stream offset advances. The processed records are then considered consumed.</p>

```sql
MERGE INTO AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED e
 USING (
  SELECT cdc.ip_address,cdc.user_login AS gamer_name,
     	cdc.user_event AS game_event_name,
     	cdc.datetime_iso8601 AS game_event_utc,
         loc.city,loc.region,loc.country,loc.timezone AS gamer_ltz_name,
         CONVERT_TIMEZONE('UTC',loc.timezone,cdc.datetime_iso8601)
         	AS game_event_ltz,
     	DAYNAME(game_event_ltz) AS dow_name,tod.tod_name
  FROM AGS_GAME_AUDIENCE.RAW.ED_CDC_STREAM cdc
  JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
   ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(cdc.ip_address)=loc.join_key
  AND IPINFO_GEOLOC.PUBLIC.TO_INT(cdc.ip_address)
  	BETWEEN loc.start_ip_int AND loc.end_ip_int
  JOIN AGS_GAME_AUDIENCE.RAW.TIME_OF_DAY_LU tod
   ON HOUR(CONVERT_TIMEZONE('UTC',loc.timezone,cdc.datetime_iso8601))=tod.hour
 ) r
 ON r.gamer_name=e.gamer_name AND r.game_event_utc=e.game_event_utc
 AND r.game_event_name=e.game_event_name
 WHEN NOT MATCHED THEN INSERT
 (ip_address,gamer_name,game_event_name,game_event_utc,city,region,country,
  gamer_ltz_name,game_event_ltz,dow_name,tod_name)
 VALUES
 (r.ip_address,r.gamer_name,r.game_event_name,r.game_event_utc,r.city,
  r.region,r.country,r.gamer_ltz_name,r.game_event_ltz,r.dow_name,r.tod_name);
```

##### 13. Create the Conditional CDC Task

<p></p><p><mark data-color="#b6d7a8" style="background-color: rgb(182, 215, 168); color: inherit;">CHECKPOINT&nbsp; CDC_LOAD_LOGS_ENHANCED is started, serverless, scheduled every five minutes, and has a stream-data WHEN condition.</mark></p><p></p><p></p><p>This step replaces the transitional task with the final CDC-based task named CDC_LOAD_LOGS_ENHANCED.</p><p>The old LOAD_LOGS_ENHANCED task is suspended.</p><p>The new task:</p><p>Runs on a five-minute schedule.</p><p>Uses a serverless warehouse.</p><p>Checks whether ED_CDC_STREAM contains data.</p><p>Executes the MERGE only when stream data is available.</p><p></p>

```sql
ALTER TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED SUSPEND;

 CREATE OR REPLACE TASK AGS_GAME_AUDIENCE.RAW.CDC_LOAD_LOGS_ENHANCED
 USER_TASK_MANAGED_INITIAL_WAREHOUSE_SIZE='XSMALL'
 SCHEDULE='5 minute'
 WHEN SYSTEM$STREAM_HAS_DATA('AGS_GAME_AUDIENCE.RAW.ED_CDC_STREAM')
 AS
 MERGE INTO AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED e
 USING (
  SELECT cdc.ip_address,cdc.user_login AS gamer_name,
     	cdc.user_event AS game_event_name,
     	cdc.datetime_iso8601 AS game_event_utc,
         loc.city,loc.region,loc.country,loc.timezone AS gamer_ltz_name,
         CONVERT_TIMEZONE('UTC',loc.timezone,cdc.datetime_iso8601)
         	AS game_event_ltz,
     	DAYNAME(game_event_ltz) AS dow_name,tod.tod_name
  FROM AGS_GAME_AUDIENCE.RAW.ED_CDC_STREAM cdc
  JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
   ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(cdc.ip_address)=loc.join_key
  AND IPINFO_GEOLOC.PUBLIC.TO_INT(cdc.ip_address)
  	BETWEEN loc.start_ip_int AND loc.end_ip_int
  JOIN AGS_GAME_AUDIENCE.RAW.TIME_OF_DAY_LU tod
   ON HOUR(CONVERT_TIMEZONE('UTC',loc.timezone,cdc.datetime_iso8601))=tod.hour
 ) r
 ON r.gamer_name=e.gamer_name AND r.game_event_utc=e.game_event_utc
 AND r.game_event_name=e.game_event_name
 WHEN NOT MATCHED THEN INSERT
 (ip_address,gamer_name,game_event_name,game_event_utc,city,region,country,
  gamer_ltz_name,game_event_ltz,dow_name,tod_name)
 VALUES
 (r.ip_address,r.gamer_name,r.game_event_name,r.game_event_utc,r.city,
  r.region,r.country,r.gamer_ltz_name,r.game_event_ltz,r.dow_name,r.tod_name);


```

##### 14. Confirm End-to-End Data Flow

<p></p><p>CHECKPOINT&nbsp; The pipe is RUNNING; ED_PIPELINE_LOGS grows; CDC task succeeds when stream data exists; enhanced rows increase for IPInfo-matched records.</p><p>This final verification step checks every major component of the pipeline.</p><p>The queries verify:</p><ol><li><p>Whether Snowpipe is running.</p></li><li><p>Whether raw pipeline rows are increasing.</p></li><li><p>Whether the stream currently has unprocessed data.</p></li><li><p>Whether enhanced records are increasing.</p></li><li><p>Whether the CDC task is executing successfully.</p></li></ol><p></p>

```sql
SELECT PARSE_JSON(SYSTEM$PIPE_STATUS(
  'AGS_GAME_AUDIENCE.RAW.PIPE_GET_NEW_FILES')) AS pipe_status;

 SELECT COUNT(*) AS ed_pipeline_rows
 FROM AGS_GAME_AUDIENCE.RAW.ED_PIPELINE_LOGS;

 SELECT SYSTEM$STREAM_HAS_DATA(
  'AGS_GAME_AUDIENCE.RAW.ED_CDC_STREAM') AS pending_stream_data;

 SELECT COUNT(*) AS enhanced_rows
 FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;

 SELECT name,state,error_message
 FROM TABLE(AGS_GAME_AUDIENCE.INFORMATION_SCHEMA.TASK_HISTORY(
  TASK_NAME=>'CDC_LOAD_LOGS_ENHANCED',RESULT_LIMIT=>20))
 ORDER BY scheduled_time DESC;


```

#### Expected output

<p><span style="color: rgb(0, 0, 0);"><strong>Run the DORA Check</strong></span></p><p></p><p>The DORA grader verifies that <code>PIPE_GET_NEW_FILES</code> exists and is currently running.</p><p>The query retrieves the pipe status and checks the <code>executionState</code> property.</p><ul><li><p>When the state is <code>RUNNING</code>, the actual value becomes <code>1</code>.</p></li><li><p>The expected value is also <code>1</code>.</p></li><li><p>The <code>GRADER</code> function compares these values.</p></li></ul><p></p>

```sql
SELECT GRADER(step, (actual = expected), actual, expected, description)
    	AS graded_results
 FROM (
 	SELECT
     	'DNGW06' AS step,
     	(
         	SELECT CASE
             	WHEN pipe_status:executionState::TEXT = 'RUNNING'
             	THEN 1 ELSE 0
         	END
         	FROM (
             	SELECT PARSE_JSON(SYSTEM$PIPE_STATUS(
                     'ags_game_audience.raw.PIPE_GET_NEW_FILES'
             	)) AS pipe_status
         	)
     	) AS actual,
     	1 AS expected,
     	'Pipe exists and is RUNNING' AS description
 );


```

![](https://ik.imagekit.io/atominc/labdocs/modules/1796939799736_DNGW06_YogzJ_9AF.png)

### Module: WRAP UP......

#### Flow

```json
[]
```

#### Procedure

##### 1. Stop All Pipeline Automation

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(244, 177, 131);"><p><span style="color: rgb(23, 54, 93);"><strong>RUN ONLY FOR OBJECTS THAT EXIST&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">SHOW the objects first. An ALTER statement returns an error when that task or pipe was never created.</span></p></td></tr></tbody></table><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Confirm no course automation is still consuming credits.<br>Expected: Relevant tasks are suspended and PIPE_GET_NEW_FILES is paused.</span></p>

```sql
USE ROLE SYSADMIN;

 SHOW TASKS IN SCHEMA AGS_GAME_AUDIENCE.RAW;
 SHOW PIPES IN SCHEMA AGS_GAME_AUDIENCE.RAW;

 ALTER TASK AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES SUSPEND;
 ALTER TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED SUSPEND;
 ALTER TASK AGS_GAME_AUDIENCE.RAW.CDC_LOAD_LOGS_ENHANCED SUSPEND;

 ALTER PIPE AGS_GAME_AUDIENCE.RAW.PIPE_GET_NEW_FILES
 SET PIPE_EXECUTION_PAUSED = TRUE;


```

### Module: DEMO we have a pipeline

#### Flow

```json
[]
```

#### Procedure

##### 1. Confirm DNGW04

```text
USE ROLE SYSADMIN;
 
 USE DATABASE AGS_GAME_AUDIENCE;
 USE SCHEMA RAW;

 SHOW TASKS LIKE 'LOAD_LOGS_ENHANCED' IN SCHEMA AGS_GAME_AUDIENCE.RAW;
 SELECT COUNT(*) FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;
```

##### 2. test 4

<p>This code loads all currently available JSON files from the <code>UNI_KISHORE_PIPELINE</code> stage into the <code>PL_GAME_LOGS</code> raw table. The predefined <code>FF_JSON_LOGS</code> file format tells Snowflake how to interpret the incoming JSON data. Snowflake also tracks previously loaded files to prevent the same file from being loaded repeatedly.</p>

```text
COPY INTO AGS_GAME_AUDIENCE.RAW.PL_GAME_LOGS
 FROM @AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE
 FILE_FORMAT = (FORMAT_NAME = AGS_GAME_AUDIENCE.RAW.FF_JSON_LOGS);
```

##### 3. Create and Test GET_NEW_FILES

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">A manual run succeeds and new files, if present, are added to PL_GAME_LOGS.</span></p></td></tr><tr><td colwidth="586" style="background-color: rgb(234, 243, 245);"><p><span style="color: rgb(23, 54, 93);"><strong>INTERMEDIATE VERSION&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The final task will be changed to serverless and five minutes later in this manual.</span></p></td></tr></tbody></table><p>This code creates a Snowflake task named <code>GET_NEW_FILES</code>. The task is initially scheduled to run every ten minutes and automatically copies newly available files from the pipeline stage into the <code>PL_GAME_LOGS</code> table. At this stage of the lab, the task is created as an intermediate version before it is later converted into a serverless task.</p>

```text
CREATE OR REPLACE TASK AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES
 
 SCHEDULE = '10 minute'
 AS
 COPY INTO AGS_GAME_AUDIENCE.RAW.PL_GAME_LOGS
 FROM @AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE
```

##### 4. Manual test the task

```text
EXECUTE TASK AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES;

 SELECT name, state, error_message
 FROM TABLE(AGS_GAME_AUDIENCE.INFORMATION_SCHEMA.TASK_HISTORY(
 	TASK_NAME => 'GET_NEW_FILES', RESULT_LIMIT => 10
 ))
 ORDER BY scheduled_time DESC;
```

<p>The <code>EXECUTE TASK</code> command manually starts the <code>GET_NEW_FILES</code> task without waiting for its scheduled execution time. The task history query then retrieves recent execution details, including the task name, execution state, and any error message. This helps confirm that the task can successfully load new files into the raw table.</p>

##### 5. Create the PL_LOGS Parsing View

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">PL_LOGS parses the pipeline table and returns IP_ADDRESS, USER_EVENT, USER_LOGIN, DATETIME_ISO8601, and RAW_LOG.</span></p></td></tr></tbody></table><p>This code creates a view named <code>PL_LOGS</code> that extracts individual values from the JSON records stored in the <code>RAW_LOG</code> column. It converts the IP address, user event, user login, and event timestamp into separate relational columns while retaining the original JSON record. Records without an IP address are excluded, and the final query checks the total number of parsed records available through the view.</p>

```text
CREATE OR REPLACE VIEW AGS_GAME_AUDIENCE.RAW.PL_LOGS AS
 SELECT
 	raw_log:ip_address::TEXT AS ip_address,
 	raw_log:user_event::TEXT AS user_event,
 	raw_log:user_login::TEXT AS user_login,
     raw_log:datetime_iso8601::TIMESTAMP_NTZ AS datetime_iso8601,
 	raw_log
 FROM AGS_GAME_AUDIENCE.RAW.PL_GAME_LOGS
 WHERE raw_log:ip_address::TEXT IS NOT NULL;

 SELECT COUNT(*) AS pl_logs_rows FROM AGS_GAME_AUDIENCE.RAW.PL_LOGS;

```

##### 6. Point the MERGE Pipeline at PL_LOGS

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colwidth="586" style="background-color: rgb(234, 243, 245);"><p><span style="color: rgb(23, 54, 93);"><strong>SOURCE CHANGE&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Only the source view changes from RAW.LOGS to </span><a target="_blank" rel="noopener noreferrer nofollow" href="http://RAW.PL"><span style="color: rgb(0, 0, 0);">RAW.PL</span></a><span style="color: rgb(0, 0, 0);">_LOGS. The target remains ENHANCED.LOGS_ENHANCED.</span></p></td></tr></tbody></table><p>This code reads the parsed game activity data from the <code>PL_LOGS</code> view and enriches it using geographic and time-of-day information. The IP address is matched with the <code>IPINFO_GEOLOC</code> location data to determine the city, region, country, and local time zone of the player. The UTC event time is converted into the player’s local time, and the event is classified by day of the week and time of day.</p><p>The enriched records are then merged into the <code>LOGS_ENHANCED</code> table. A record is inserted only when a matching combination of gamer name, event timestamp, and event name does not already exist. This prevents duplicate records from being added to the target table.</p>

```text
MERGE INTO AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED e
 USING (
 	SELECT logs.ip_address,
        	logs.user_login AS gamer_name,
        	logs.user_event AS game_event_name,
        	logs.datetime_iso8601 AS game_event_utc,
        	loc.city, loc.region, loc.country,
        	loc.timezone AS gamer_ltz_name,
            CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601)
            	AS game_event_ltz,
        	DAYNAME(game_event_ltz) AS dow_name,
        	tod.tod_name
 	FROM AGS_GAME_AUDIENCE.RAW.PL_LOGS logs
 	JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
   	ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(logs.ip_address)=loc.join_key
  	AND IPINFO_GEOLOC.PUBLIC.TO_INT(logs.ip_address)
      	BETWEEN loc.start_ip_int AND loc.end_ip_int
 	JOIN AGS_GAME_AUDIENCE.RAW.TIME_OF_DAY_LU tod
   	ON HOUR(CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601))
      	= tod.hour
 ) r
 ON  r.gamer_name=e.gamer_name
 AND r.game_event_utc=e.game_event_utc
 AND r.game_event_name=e.game_event_name
 WHEN NOT MATCHED THEN INSERT (
  ip_address,gamer_name,game_event_name,game_event_utc,city,region,country,
  gamer_ltz_name,game_event_ltz,dow_name,tod_name
 ) VALUES (
  r.ip_address,r.gamer_name,r.game_event_name,r.game_event_utc,r.city,
  r.region,r.country,r.gamer_ltz_name,r.game_event_ltz,r.dow_name,r.tod_name
 );

```

##### 7. Create a Daily Resource Monitor

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">PIPELINE_DAILY_RM has a daily quota of one credit and is assigned to COMPUTE_WH.</span></p></td></tr><tr><td colwidth="586" style="background-color: rgb(244, 177, 131);"><p><span style="color: rgb(23, 54, 93);"><strong>COST SAFETY&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Always suspend learning tasks when finished. If the monitor stops work for the day, increase the quota deliberately only when more lab time is needed.</span></p></td></tr></tbody></table><p>This code creates a resource monitor named <code>PIPELINE_DAILY_RM</code> with a daily credit quota of one Snowflake credit. When the complete quota is consumed, the associated warehouse is suspended immediately to prevent additional credit usage. The resource monitor is assigned to the <code>COMPUTE_WH</code> warehouse, providing cost control while the pipeline is being tested.</p>

```text
USE ROLE ACCOUNTADMIN;

 CREATE OR REPLACE RESOURCE MONITOR PIPELINE_DAILY_RM
 WITH CREDIT_QUOTA = 1
 FREQUENCY = DAILY
 START_TIMESTAMP = IMMEDIATELY
 TRIGGERS ON 100 PERCENT DO SUSPEND_IMMEDIATE;

 ALTER WAREHOUSE COMPUTE_WH
 SET RESOURCE_MONITOR = PIPELINE_DAILY_RM;

 USE ROLE SYSADMIN;


```

##### 8. Test the Two-Task Pipeline

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colwidth="586" style="background-color: rgb(234, 243, 245);"><p><span style="color: rgb(23, 54, 93);"><strong>TEMPORARY SCHEDULES&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">At this intermediate stage, both tasks may have independent schedules. The final design makes LOAD_LOGS_ENHANCED dependent on GET_NEW_FILES.</span></p></td></tr></tbody></table><p>This code clears the existing records from the <code>LOGS_ENHANCED</code> table so the pipeline can be tested from a clean state. It then resumes both the <code>GET_NEW_FILES</code> and <code>LOAD_LOGS_ENHANCED</code> tasks. At this intermediate stage, the tasks may run using their own independent schedules.</p>

```text
TRUNCATE TABLE AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;

 ALTER TASK AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES RESUME;
 ALTER TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED RESUME;


```

##### 9. Trace counts through the pipeline

```text
LIST @AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE;
 SELECT COUNT(*) AS raw_rows FROM AGS_GAME_AUDIENCE.RAW.PL_GAME_LOGS;
 SELECT COUNT(*) AS parsed_rows FROM AGS_GAME_AUDIENCE.RAW.PL_LOGS;
 SELECT COUNT(*) AS enhanced_rows FROM AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED;


```

<p>This code checks the movement of data through each layer of the pipeline. The <code>LIST</code> command displays the source files available in the stage. The following queries count the records in the raw pipeline table, parsed view, and enhanced target table. Comparing these counts helps verify that data is successfully progressing from ingestion to parsing and enrichment.</p>

##### 10. Grant Serverless Privilege

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">SYSADMIN can create and operate serverless tasks.</span></p></td></tr><tr><td colwidth="586" style="background-color: rgb(244, 177, 131);"><p><span style="color: rgb(23, 54, 93);"><strong>SERVERLESS SETTING&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">USER_TASK_MANAGED_INITIAL_WAREHOUSE_SIZE replaces WAREHOUSE. Never specify both in the same task.</span></p></td></tr></tbody></table><p>This code temporarily switches to the <code>ACCOUNTADMIN</code> role and grants the <code>EXECUTE MANAGED TASK</code> privilege to the <code>SYSADMIN</code> role. This permission allows <code>SYSADMIN</code> to create, execute, and manage serverless Snowflake tasks. After granting the privilege, the active role is switched back to <code>SYSADMIN</code> for the remaining lab activities.</p>

```text
USE ROLE ACCOUNTADMIN;
 GRANT EXECUTE MANAGED TASK ON ACCOUNT TO ROLE SYSADMIN;
 USE ROLE SYSADMIN;
```

##### 11. Create the Final Serverless Task Graph

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Task graph: GET_NEW_FILES → LOAD_LOGS_ENHANCED. Both are serverless and owned by SYSADMIN.</span></p></td></tr></tbody></table><p>This code recreates <code>GET_NEW_FILES</code> as the root task of the final pipeline. It is configured to run every five minutes and uses Snowflake-managed serverless compute with an initial warehouse size of <code>XSMALL</code>. During each scheduled execution, the task loads newly available JSON files from the external stage into the <code>PL_GAME_LOGS</code> table.</p>

```text
CREATE OR REPLACE TASK AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES
 SCHEDULE = '5 minute'
 USER_TASK_MANAGED_INITIAL_WAREHOUSE_SIZE = 'XSMALL'
 AS
 COPY INTO AGS_GAME_AUDIENCE.RAW.PL_GAME_LOGS
 FROM @AGS_GAME_AUDIENCE.RAW.UNI_KISHORE_PIPELINE
 FILE_FORMAT = (FORMAT_NAME = AGS_GAME_AUDIENCE.RAW.FF_JSON_LOGS);


```

##### 12. Child task — runs after the root succeeds

<p>This code recreates <code>LOAD_LOGS_ENHANCED</code> as a serverless child task that runs only after <code>GET_NEW_FILES</code> completes successfully. It reads the newly ingested data through the <code>PL_LOGS</code> view, enriches it with location and time-of-day information, and merges the processed records into the <code>LOGS_ENHANCED</code> table.</p><p>The <code>AFTER</code> clause creates the dependency between the two tasks, producing the following task graph:</p><p><code>GET_NEW_FILES → LOAD_LOGS_ENHANCED</code></p><p>This ensures that data enrichment begins only after the latest files have been loaded.</p>

```text
CREATE OR REPLACE TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED
 USER_TASK_MANAGED_INITIAL_WAREHOUSE_SIZE = 'XSMALL'
 AFTER AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES
 AS
 MERGE INTO AGS_GAME_AUDIENCE.ENHANCED.LOGS_ENHANCED e
 USING (
  SELECT logs.ip_address, logs.user_login AS gamer_name,
     	logs.user_event AS game_event_name,
     	logs.datetime_iso8601 AS game_event_utc,
         loc.city,loc.region,loc.country,loc.timezone AS gamer_ltz_name,
         CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601)
         	AS game_event_ltz,
     	DAYNAME(game_event_ltz) AS dow_name,tod.tod_name
  FROM AGS_GAME_AUDIENCE.RAW.PL_LOGS logs
  JOIN IPINFO_GEOLOC.DEMO.LOCATION loc
    ON IPINFO_GEOLOC.PUBLIC.TO_JOIN_KEY(logs.ip_address)=loc.join_key
   AND IPINFO_GEOLOC.PUBLIC.TO_INT(logs.ip_address)
   	BETWEEN loc.start_ip_int AND loc.end_ip_int
  JOIN AGS_GAME_AUDIENCE.RAW.TIME_OF_DAY_LU tod
    ON HOUR(CONVERT_TIMEZONE('UTC',loc.timezone,logs.datetime_iso8601))
   	=tod.hour
 ) r
 ON r.gamer_name=e.gamer_name AND r.game_event_utc=e.game_event_utc
 AND r.game_event_name=e.game_event_name
 WHEN NOT MATCHED THEN INSERT
 (ip_address,gamer_name,game_event_name,game_event_utc,city,region,country,
  gamer_ltz_name,game_event_ltz,dow_name,tod_name)
 VALUES
 (r.ip_address,r.gamer_name,r.game_event_name,r.game_event_utc,r.city,
  r.region,r.country,r.gamer_ltz_name,r.game_event_ltz,r.dow_name,r.tod_name);


```

##### 13. Resume in Dependency Order

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Both tasks show Started. GET_NEW_FILES has a schedule; LOAD_LOGS_ENHANCED shows its predecessor.</span></p></td></tr></tbody></table><p>This code resumes the child task first and then resumes the root task. Resuming tasks in this order ensures that the complete task graph is active before the scheduled root task begins running. The <code>SHOW TASKS</code> command is used to confirm that both tasks are started and that the child task correctly displays <code>GET_NEW_FILES</code> as its predecessor.</p>

```text
-- Resume child first, then root.
 ALTER TASK AGS_GAME_AUDIENCE.RAW.LOAD_LOGS_ENHANCED RESUME;
 ALTER TASK AGS_GAME_AUDIENCE.RAW.GET_NEW_FILES RESUME;

 SHOW TASKS IN SCHEMA AGS_GAME_AUDIENCE.RAW;


```

##### 14. Check scheduled history

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">At least one GET_NEW_FILES row has STATE = SUCCEEDED and SCHEDULED_FROM = SCHEDULE.</span></p></td></tr></tbody></table><p>This code retrieves recent execution history for the <code>GET_NEW_FILES</code> task. It displays the task state, execution source, scheduled time, completion time, and any error message. The results are ordered from the most recent execution to the oldest. This allows the learner to confirm that the task was triggered automatically by its schedule and completed successfully.</p>

```text
SELECT name,state,scheduled_from,scheduled_time,completed_time,error_message
 FROM TABLE(AGS_GAME_AUDIENCE.INFORMATION_SCHEMA.TASK_HISTORY(
 	TASK_NAME => 'GET_NEW_FILES', RESULT_LIMIT => 20
 ))
 ORDER BY scheduled_time DESC;


```

##### 15. Wait for the Scheduled Execution

<p>After resuming the task graph, the pipeline must be allowed to run for at least one complete five-minute schedule cycle. A manual execution alone is not sufficient for the DORA validation. The task history should show a successful <code>GET_NEW_FILES</code> execution where the <code>SCHEDULED_FROM</code> value is recorded as <code>SCHEDULE</code>.</p>

#### Expected output

<p><span style="color: rgb(0, 0, 0);"><strong>Run the DORA Check</strong></span></p><table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The GRADER result reports a pass for DNGW05.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(244, 177, 131);"><p><span style="color: rgb(23, 54, 93);"><strong>AFTER PASSING&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Suspend both tasks when you finish learning to conserve credits.</span></p></td></tr></tbody></table><p>This code runs the Snowflake <code>GRADER</code> function for the <code>DNGW05</code> checkpoint. It examines the execution history of the <code>GET_NEW_FILES</code> task and checks whether at least one execution was triggered by the schedule and completed successfully. If such a record exists, the actual value becomes <code>1</code>, matching the expected value, and the grader reports that the lab has passed.</p>

```text
SELECT GRADER(step, (actual = expected), actual, expected, description)
    	AS graded_results
 FROM (
 	SELECT
     	'DNGW05' AS step,
     	(
         	SELECT MAX(tally)
         	FROM (
             	SELECT CASE
                 	WHEN scheduled_from = 'SCHEDULE' AND state = 'SUCCEEDED'
                 	THEN 1 ELSE 0
             	END AS tally
             	FROM TABLE(AGS_GAME_AUDIENCE.INFORMATION_SCHEMA.TASK_HISTORY(
                 	TASK_NAME => 'GET_NEW_FILES'
             	))
         	)
     	) AS actual,
     	1 AS expected,
     	'Task succeeds from schedule' AS description
 );


```
