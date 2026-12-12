# Data Lake

- Source: https://labdocs.atomapps.space/
- Publicly open backup: hidden=false; locked=false
- Group: SnowFlake

## Lab: Data Lake 1

### Module: Dora integration

#### Explanation

<h2>Introduction</h2><p>In this lab, we will configure the DORA integration required to validate Snowflake lab activities. First, an API integration is created to allow the Snowflake account to communicate securely with the external DORA service through AWS API Gateway. Next, an external <code>GRADER</code> function is created in Snowflake so that completed lab activities can be compared against the expected results. Once this setup is complete, the grader function can be used in subsequent DORA exercises to verify whether each required task has been completed successfully.</p><p></p>

#### Overview

<p> </p>

#### Flow

```json
[
  {
    "id": "7f782731c0",
    "label": "Run the API Integration Script",
    "type": "start"
  },
  {
    "id": "c2eb434070",
    "label": "Set up the Grader Function",
    "type": "process"
  },
  {
    "id": "f663f54446",
    "label": "confirm Grader is working?",
    "type": "decision"
  }
]
```

#### Procedure

##### 1. Run the API Integration Script

<p>This code switches to the <code>ACCOUNTADMIN</code> role and creates an API integration named <code>DORA_API_INTEGRATION</code>. The integration allows Snowflake to communicate with the external DORA service through AWS API Gateway.</p><p>The AWS IAM role specified in the integration provides the required authorization, while the <code>API_ALLOWED_PREFIXES</code> setting restricts communication to the designated DORA API endpoint. Setting <code>ENABLED = TRUE</code> activates the integration so it can be used by an external function later in the lab.</p><p></p><p><span style="color: rgb(255, 0, 0);"><strong>Purpose:</strong></span><br>This step creates the communication bridge between the Snowflake account and the external DORA grading service.</p>

```sql
use role accountadmin;

create or replace api integration dora_api_integration
api_provider = aws_api_gateway
api_aws_role_arn = 'arn:aws:iam::321463406630:role/snowflakeLearnerAssumedRole'
enabled = true
api_allowed_prefixes = ('https://awy6hshxy4.execute-api.us-west-2.amazonaws.com/dev/edu_dora');

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788600038997_Screenshot_2026-09-05_142609_V8iU8CXUk.png)

##### 2. Set up the Grader Function

<p>This code creates an external function named <code>GRADER</code> inside <code>UTIL_DB.PUBLIC</code>. The function accepts information about a DORA validation step, including the step name, whether the condition passed, the actual value obtained, the expected value, and a description.</p><p>The function uses the previously created <code>DORA_API_INTEGRATION</code> to send this information to the external DORA grading endpoint. It also passes Snowflake context information such as the current account, statement, and timestamp so that the grading service can identify and validate the execution.</p><p></p><p><span style="color: rgb(255, 0, 0);">Purpose:</span><br>This function acts as the link between Snowflake lab queries and the DORA grading system.</p>

```sql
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

![](https://ik.imagekit.io/atominc/labdocs/steps/1788600048989_Screenshot_2026-09-05_142736_GS8L0ygVi.png)

##### 3. This confirms that DORA is set up correctly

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

![](https://ik.imagekit.io/atominc/labdocs/steps/1788599768684_Screenshot_2026-09-05_144232_rsAHz78Un.png)

#### Expected output

<h3>Overall Lab Flow</h3><p><code>Snowflake → API Integration → AWS API Gateway → DORA Grader</code></p><p>The API integration establishes communication first, and the external <code>GRADER</code> function then uses that connection to validate DORA lab checkpoints. Once configured, future labs can call the grader function to determine whether the required Snowflake objects, queries, or results match the expected values.</p>

### Module: REVIEWING DATA STRUCTURING & STAGE TYPES

#### Explanation

<p>In this lab, we will review the different data types supported by Snowflake and understand the difference between structured, semi-structured, and unstructured data. We will then create a new database and schema for Zena’s Athleisure project and explore how Snowflake stages can be used as named gateways for working with files.</p><p>The lab also introduces two internal stages for storing product images and metadata files using different encryption settings. Finally, we will verify that the stages were created correctly and run the DORA <code>DLKW01</code> check to validate the completed setup.</p><p>The lab specifically introduces the idea that a Snowflake stage can be treated as a <strong>named gateway to files</strong>, rather than thinking of stages only in connection with <code>COPY INTO</code>.</p><h2><span style="color: rgb(0, 0, 0);">Learning Objectives</span></h2><p><span style="color: rgb(0, 0, 0);">• Review Snowflake data types.<br>• Understand structured, semi-structured and unstructured data.<br>• Create a new database for Zena's Athleisure project.<br>• Create internal stages and upload files.<br>• Understand the modern purpose of Snowflake Stages.</span></p><h2><span style="color: rgb(0, 0, 0);">Prerequisites</span></h2><table style="width: 593px;"><colgroup><col style="width: 295px;"><col style="width: 298px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="295"><p><span style="color: rgb(0, 0, 0);">Item</span></p></td><td colspan="1" rowspan="1" colwidth="298"><p><span style="color: rgb(0, 0, 0);">Value</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="295"><p><span style="color: rgb(0, 0, 0);">Role</span></p></td><td colspan="1" rowspan="1" colwidth="298"><p><span style="color: rgb(0, 0, 0);">SYSADMIN</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="295"><p><span style="color: rgb(0, 0, 0);">Warehouse</span></p></td><td colspan="1" rowspan="1" colwidth="298"><p><span style="color: rgb(0, 0, 0);">COMPUTE_WH</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="295"><p><span style="color: rgb(0, 0, 0);">Database</span></p></td><td colspan="1" rowspan="1" colwidth="298"><p><span style="color: rgb(0, 0, 0);">UTIL_DB then ZENAS_ATHLEISURE_DB</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="295"><p><span style="color: rgb(0, 0, 0);">Schema</span></p></td><td colspan="1" rowspan="1" colwidth="298"><p><span style="color: rgb(0, 0, 0);">PUBLIC then PRODUCTS</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="295"><p><span style="color: rgb(0, 0, 0);">Downloads</span></p></td><td colspan="1" rowspan="1" colwidth="298"><p><a target="_blank" rel="noopener noreferrer nofollow" href="http://sweatsuits.zip"><span style="color: rgb(0, 0, 0);">sweatsuits.zip</span></a><span style="color: rgb(0, 0, 0);">, </span><a target="_blank" rel="noopener noreferrer nofollow" href="http://metadata.zip"><span style="color: rgb(0, 0, 0);">metadata.zip</span></a></p></td></tr></tbody></table><h2><span style="color: rgb(0, 0, 0);"><strong>Bridge Concept: What is a Stage?</strong></span></h2><p><span style="color: rgb(0, 0, 0);">Earlier badges used Stages mainly with COPY INTO. In Badge 4, think of a Stage as a named gateway to files. The files may stay where they are while Snowflake reads them directly. A Stage object stores connection information, not the file contents.</span></p><p><br></p>

#### Overview

<p> </p>

#### Flow

```json
[
  {
    "id": "6c941f9dfd",
    "label": "Review Data Types",
    "type": "start"
  },
  {
    "id": "62172fc501",
    "label": "Create ZENAS_ATHLEISURE_DB",
    "type": "process"
  },
  {
    "id": "5bdb23f514",
    "label": "Drop PUBLIC",
    "type": "io"
  },
  {
    "id": "5f86454ae0",
    "label": "Create PRODUCTS",
    "type": "io"
  },
  {
    "id": "6ff4ac7bad",
    "label": "Create SWEATSUITS Stage",
    "type": "io"
  },
  {
    "id": "e31dbd6abf",
    "label": " Upload Images",
    "type": "process"
  },
  {
    "id": "9d26f42b4d",
    "label": "Create PRODUCT_METADATA Stage",
    "type": "process"
  },
  {
    "id": "88661d198e",
    "label": "Upload Metadata",
    "type": "process"
  },
  {
    "id": "7bfb71b470",
    "label": "Verify Stages",
    "type": "decision"
  },
  {
    "id": "91f8abf667",
    "label": "Run DORA Check",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Reviewing Data Types

```sql
USE ROLE SYSADMIN;
 USE DATABASE UTIL_DB;
 USE SCHEMA PUBLIC;

```

<p>This code sets the Snowflake working environment for the lab. It activates the <code>SYSADMIN</code> role and selects the <code>UTIL_DB</code> database and <code>PUBLIC</code> schema.</p><p>Using the correct role, database, and schema ensures that the objects created in the next steps are placed in the intended location.</p><h3>What each command does</h3><ul><li><p><code>USE ROLE SYSADMIN</code> selects the <code>SYSADMIN</code> role.</p></li><li><p><code>USE DATABASE UTIL_DB</code> makes <code>UTIL_DB</code> the active database.</p></li><li><p><code>USE SCHEMA PUBLIC</code> selects the <code>PUBLIC</code> schema.</p></li></ul><p><strong>Purpose:</strong><br>To establish the correct Snowflake context before reviewing and creating different data types.</p>

##### 2. Create the demonstration table.

```sql
create or replace table util_db.public.my_data_types
(
  my_number number
, my_text varchar(10)
, my_bool boolean
, my_float float
, my_date date
, my_timestamp timestamp_tz
, my_variant variant
, my_array array
, my_object object
, my_geography geography
, my_geometry geometry
, my_vector vector(int,16)
);
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788604349294_Screenshot_2026-09-05_153113_SWeFvX9rc.png)

<p>This code creates a demonstration table named <code>MY_DATA_TYPES</code> in <code>UTIL_DB.PUBLIC</code>. The table contains columns representing several Snowflake data types so that learners can review how different kinds of information can be stored.</p><p>The table includes standard relational types such as numbers, text, Boolean values, dates, and timestamps, along with semi-structured types such as <code>VARIANT</code>, <code>ARRAY</code>, and <code>OBJECT</code>. It also includes geographic, geometric, and vector data types.</p><h3>Data types demonstrated</h3><ul><li><p><code>NUMBER</code> for numeric values</p></li><li><p><code>VARCHAR(10)</code> for text values</p></li><li><p><code>BOOLEAN</code> for true/false values</p></li><li><p><code>FLOAT</code> for decimal or floating-point values</p></li><li><p><code>DATE</code> for calendar dates</p></li><li><p><code>TIMESTAMP_TZ</code> for timestamps containing time-zone information</p></li><li><p><code>VARIANT</code> for semi-structured data</p></li><li><p><code>ARRAY</code> for collections of values</p></li><li><p><code>OBJECT</code> for key-value structured information</p></li><li><p><code>GEOGRAPHY</code> for geographic data</p></li><li><p><code>GEOMETRY</code> for geometric data</p></li><li><p><code>VECTOR(INT,16)</code> for a 16-dimensional integer vector</p></li></ul><p><strong>Purpose:</strong><br>To provide a single table that demonstrates the variety of data types Snowflake can handle.</p>

##### 3. Verify the table.

<p><span style="color: rgb(0, 0, 0);">Expected: All columns appear with their data types.</span></p><h2><span style="color: rgb(0, 0, 0);"><strong>Concept Review</strong></span></h2><table style="width: 593px;"><colgroup><col style="width: 198px;"><col style="width: 197px;"><col style="width: 198px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="198"><p><span style="color: rgb(0, 0, 0);">Category</span></p></td><td colspan="1" rowspan="1" colwidth="197"><p><span style="color: rgb(0, 0, 0);">Examples</span></p></td><td colspan="1" rowspan="1" colwidth="198"><p><span style="color: rgb(0, 0, 0);">Description</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="198"><p><span style="color: rgb(0, 0, 0);">Structured</span></p></td><td colspan="1" rowspan="1" colwidth="197"><p><span style="color: rgb(0, 0, 0);">CSV, Tables</span></p></td><td colspan="1" rowspan="1" colwidth="198"><p><span style="color: rgb(0, 0, 0);">Rows and columns.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="198"><p><span style="color: rgb(0, 0, 0);">Semi-Structured</span></p></td><td colspan="1" rowspan="1" colwidth="197"><p><span style="color: rgb(0, 0, 0);">JSON, XML</span></p></td><td colspan="1" rowspan="1" colwidth="198"><p><span style="color: rgb(0, 0, 0);">Nested key/value data.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="198"><p><span style="color: rgb(0, 0, 0);">Unstructured</span></p></td><td colspan="1" rowspan="1" colwidth="197"><p><span style="color: rgb(0, 0, 0);">Images, PDFs, Audio, Video</span></p></td><td colspan="1" rowspan="1" colwidth="198"><p><span style="color: rgb(0, 0, 0);">Binary or document files.</span></p></td></tr></tbody></table><p></p>

```sql
DESC TABLE MY_DATA_TYPES;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788604461319_Verify_the_table.__9_Mh2e1y.png)

<p>This code uses the <code>DESC TABLE</code> command to display the structure of the <code>MY_DATA_TYPES</code> table. The result allows us to verify that all of the columns were created successfully and that each column has the intended Snowflake data type.</p><p>The lab also reviews three broad categories of data:</p><ul><li><p><strong>Structured:</strong> CSV files and tables organized into rows and columns.</p></li><li><p><strong>Semi-structured:</strong> JSON and XML containing nested key-value information.</p></li><li><p><strong>Unstructured:</strong> Images, PDFs, audio, and video files.</p></li></ul><p><strong>Purpose:</strong><br>To confirm the demonstration table structure and reinforce the distinction between structured, semi-structured, and unstructured data.</p>

##### 4. Zena's Athleisure Product Catalog!

```sql
USE ROLE SYSADMIN;
 CREATE DATABASE ZENAS_ATHLEISURE_DB;
 USE DATABASE ZENAS_ATHLEISURE_DB;
//Drop the default PUBLIC schema and create a Products schema
DROP SCHEMA PUBLIC;
CREATE SCHEMA PRODUCTS;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788604853088_Zena_s_Athleisure_Product_Catalog__NqL8ca_ZB.png)

<p>This code creates the Snowflake environment that will be used for Zena’s Athleisure product catalog.</p><p>First, the <code>SYSADMIN</code> role is selected. A new database named <code>ZENAS_ATHLEISURE_DB</code> is then created and made the active database. The default <code>PUBLIC</code> schema is removed, and a dedicated <code>PRODUCTS</code> schema is created for storing the objects related to the project.</p><h3>What each command does</h3><ul><li><p><code>USE ROLE SYSADMIN</code> selects the role responsible for creating the database.</p></li><li><p><code>CREATE DATABASE ZENAS_ATHLEISURE_DB</code> creates the new project database.</p></li><li><p><code>USE DATABASE ZENAS_ATHLEISURE_DB</code> makes the new database active.</p></li><li><p><code>DROP SCHEMA PUBLIC</code> removes the automatically created <code>PUBLIC</code> schema.</p></li><li><p><code>CREATE SCHEMA PRODUCTS</code> creates a dedicated schema for product-related objects.</p></li></ul><p></p>

##### 5. Create SWEATSUITS Internal Stage

<p><span style="color: rgb(0, 0, 0);">Navigation: Data → Databases → ZENAS_ATHLEISURE_DB → PRODUCTS → Stages → + Stage</span></p><p><span style="color: rgb(0, 0, 0);">Configuration:<br>1. Stage Type: Internal Stage<br>2. Name: SWEATSUITS<br>3. Enable Directory Table: Yes<br>4. Encryption: Server-side<br>5. Click Create</span></p><h2><span style="color: rgb(255, 255, 255);"><mark data-color="#000000" style="background-color: rgb(0, 0, 0); color: inherit;">Extract </mark></span><a target="_blank" rel="noopener noreferrer nofollow" href="https://drive.google.com/file/d/18gID-GlnJc2wFiMMa8FhqtjkNJsxvZ2-/view?usp=sharing"><span style="color: rgb(74, 134, 232);"><strong><mark data-color="#000000" style="background-color: rgb(0, 0, 0); color: inherit;">sweatsuits.zip</mark></strong></span><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#000000" style="background-color: rgb(0, 0, 0); color: inherit;"> </mark></strong></span></a><span style="color: rgb(255, 255, 255);"><mark data-color="#000000" style="background-color: rgb(0, 0, 0); color: inherit;">on your computer. Do NOT upload the ZIP file. Upload all extracted PNG images.</mark></span></h2><p></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788604922358_Create_SWEATSUITS_Internal_Stage_jaUTbEDFz.png)

<p>In this step, we create an internal stage named <code>SWEATSUITS</code> inside the <code>PRODUCTS</code> schema. The stage is configured with a directory table enabled and uses server-side encryption.</p><p>The <code>sweatsuits.zip</code> file must first be extracted on the local computer. The ZIP file itself should not be uploaded. Instead, all of the extracted PNG product images are uploaded into the <code>SWEATSUITS</code> stage.</p><p>The lab specifies:</p><ul><li><p>Stage Type: <code>Internal Stage</code></p></li><li><p>Name: <code>SWEATSUITS</code></p></li><li><p>Directory Table: Enabled</p></li><li><p>Encryption: Server-side</p></li></ul><p></p>

```sql
LIST @SWEATSUITS;
```

##### 6. Create PRODUCT_METADATA Stage

<h3></h3><ol><li><p>Create Another Internal Stage</p></li><li><p>Again, in the PRODUCTS schema of Zena's database, and owned by <strong>SYSADMIN</strong>.</p></li><li><p>This time create an internal stage and call it <strong>PRODUCT_METADATA.</strong></p></li><li><p><span style="color: rgb(192, 57, 43);"><strong>THIS TIME USE CLIENT-SIDE ENCRYPTION.</strong></span></p></li><li><p>Load the files from this zip into the new stage:&nbsp;<a target="_blank" rel="noopener noreferrer nofollow" href="https://drive.google.com/file/d/1O5XR3I6Yxgfknl_Fsu0QTjI6D6AaYpGn/view?usp=sharing"><span style="color: rgb(74, 134, 232);">metadata.zip</span></a></p></li><li><p><span style="color: rgb(0, 0, 0);">Extract</span><span style="color: rgb(74, 134, 232);"> </span><a target="_blank" rel="noopener noreferrer nofollow" href="https://drive.google.com/file/d/1O5XR3I6Yxgfknl_Fsu0QTjI6D6AaYpGn/view?usp=sharing"><span style="color: rgb(74, 134, 232);">metadata.zip</span></a><span style="color: rgb(0, 0, 0);"> and upload the text files to PRODUCT_METADATA.</span></p></li></ol><p></p><p>This step creates another internal stage inside the <code>PRODUCTS</code> schema, this time named <code>PRODUCT_METADATA</code>.</p><p>Unlike the <code>SWEATSUITS</code> stage, this stage must use <strong>client-side encryption</strong>. The <code>metadata.zip</code> file is extracted locally, and the resulting text files are uploaded into the <code>PRODUCT_METADATA</code> stage.</p><p>This gives the project two different internal stages:</p><p><code>SWEATSUITS</code> → PNG product images → Server-side encryption</p><p><code>PRODUCT_METADATA</code> → Text metadata files → Client-side encryption</p><p><br></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788604978339_Create_PRODUCT_METADATA_Stage_Xgt0txF7s.png)

##### 7. Verification

```sql
SHOW STAGES;

 SELECT STAGE_NAME, STAGE_SCHEMA, STAGE_TYPE
 FROM ZENAS_ATHLEISURE_DB.INFORMATION_SCHEMA.STAGES
 WHERE STAGE_SCHEMA='PRODUCTS';

```

<p><span style="color: rgb(0, 0, 0);"><mark data-color="#00ff00" style="background-color: rgb(0, 255, 0); color: inherit;">Expected: SWEATSUITS and PRODUCT_METADATA are displayed as Internal Named stages.</mark></span></p><p><br></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788605032622_VERIFICATION_QU05wTkDI.png)

#### Expected output

<p><span style="color: rgb(0, 0, 0);"><strong>DORA DLKW01</strong></span></p><p></p><p>This code uses the Snowflake <code>GRADER</code> function to validate the stage configuration created in the lab.</p><p>The inner query searches <code>ZENAS_ATHLEISURE_DB.INFORMATION_SCHEMA.STAGES</code> and counts the expected stages in the <code>PRODUCTS</code> schema. The expected result is <code>2</code>, representing the <code>SWEATSUITS</code> and <code>PRODUCT_METADATA</code> stages.</p><p>The values are then passed to the DORA grader:</p><ul><li><p><strong>Step:</strong> <code>DLKW01</code></p></li><li><p><strong>Actual:</strong> Number of qualifying stages found</p></li><li><p><strong>Expected:</strong> <code>2</code></p></li><li><p><strong>Description:</strong> <code>Zena stages look good</code></p></li></ul><p>If the actual count matches the expected count, the DORA check confirms that the required stage setup has been completed successfully.</p>

```sql
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from
(
 SELECT
 'DLKW01' as step
  ,( select count(*)  
      from ZENAS_ATHLEISURE_DB.INFORMATION_SCHEMA.STAGES 
      where stage_schema = 'PRODUCTS'
      and 
      (stage_type = 'Internal Named' 
      and stage_name = ('PRODUCT_METADATA'))
      or stage_name = ('SWEATSUITS')
   ) as actual
, 2 as expected
, 'Zena stages look good' as description
);
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1788605000682_DLK02_AGBFUPOej.png)

### Module: Querying Stage Files [From Stage Files to Clean Views]

#### Explanation

<h2>Introduction</h2><p>In this exercise, we will learn how to work directly with files stored in a Snowflake internal stage without first loading the data into tables. Using the <code>PRODUCT_METADATA</code> stage, we will inspect staged files, query their contents, identify the correct field and record delimiters, and create appropriate Snowflake file formats.</p><p>We will then clean unwanted CRLF characters and empty records before creating reusable views that present the staged data in a clean, structured, and business-friendly format. Finally, verification queries and the DORA <code>DLKW02</code> check will be used to confirm that the staged data has been parsed and cleaned correctly.</p>

#### Overview

<table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(217, 234, 247);"><p><span style="color: rgb(0, 0, 0);"><strong>Manual goal: </strong>Complete the entire module without returning to the Snowflake lesson. All SQL is provided in execution order, with expected results and recovery steps.</span></p></td></tr></tbody></table><p></p>

#### Flow

```json
[
  {
    "id": "e89579a20e",
    "label": "Lab Setup and Object Checklist",
    "type": "start"
  },
  {
    "id": "0b0cd3f26d",
    "label": "Inspecting an Internal Stage",
    "type": "decision"
  },
  {
    "id": "6d06fb8d17",
    "label": "Querying All Files and One File",
    "type": "process"
  },
  {
    "id": "7dccbb15a6",
    "label": "Why the Raw Output Looks Strange",
    "type": "process"
  },
  {
    "id": "7c0781e923",
    "label": "Exploratory File Formats 1, 2 and 3",
    "type": "decision"
  },
  {
    "id": "abe4b8cfdd",
    "label": "Repurpose File Format 1 for Sizes",
    "type": "process"
  },
  {
    "id": "889714fcc2",
    "label": "Repurpose File Format 2 for Product Line",
    "type": "process"
  },
  {
    "id": "ee65557c4e",
    "label": "Remove CRLF and Empty Rows",
    "type": "process"
  },
  {
    "id": "dfd9557871",
    "label": "Create Three Reusable Views",
    "type": "process"
  },
  {
    "id": "7e50127d45",
    "label": "Final Verification and DORA DLKW02",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Lab Setup and Object Checklist

<p><span style="color: rgb(0, 0, 0);">This module works with three text files already uploaded to the internal stage PRODUCT_METADATA. The files are queried directly from the stage. They are not loaded into Snowflake tables.</span></p><table style="width: 592px;"><colgroup><col style="width: 278px;"><col style="width: 314px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="278" style="background-color: rgb(31, 78, 121);"><p><span style="color: rgb(255, 255, 255);"><strong>Requirement</strong></span></p></td><td colspan="1" rowspan="1" colwidth="314" style="background-color: rgb(31, 78, 121);"><p><span style="color: rgb(255, 255, 255);"><strong>Required value</strong></span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="278"><p><span style="color: rgb(0, 0, 0);">Role</span></p></td><td colspan="1" rowspan="1" colwidth="314"><p><span style="color: rgb(0, 0, 0);">SYSADMIN</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="278"><p><span style="color: rgb(0, 0, 0);">Database</span></p></td><td colspan="1" rowspan="1" colwidth="314"><p><span style="color: rgb(0, 0, 0);">ZENAS_ATHLEISURE_DB</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="278"><p><span style="color: rgb(0, 0, 0);">Schema</span></p></td><td colspan="1" rowspan="1" colwidth="314"><p><span style="color: rgb(0, 0, 0);">PRODUCTS</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="278"><p><span style="color: rgb(0, 0, 0);">Stage</span></p></td><td colspan="1" rowspan="1" colwidth="314"><p><span style="color: rgb(0, 0, 0);">PRODUCT_METADATA</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="278"><p><span style="color: rgb(0, 0, 0);">Files</span></p></td><td colspan="1" rowspan="1" colwidth="314"><p><span style="color: rgb(0, 0, 0);">product_coordination_suggestions.txt, sweatsuit_sizes.txt, swt_product_line.txt</span></p></td></tr></tbody></table><p><strong>Purpose:</strong><br>To establish the correct role, database, schema, and warehouse before querying staged files.</p>

```sql
USE ROLE SYSADMIN;
 USE DATABASE ZENAS_ATHLEISURE_DB;
 USE SCHEMA PRODUCTS;
 USE WAREHOUSE COMPUTE_WH;


```

<p>This code establishes the Snowflake environment required for the exercise. It activates the <code>SYSADMIN</code> role, selects the <code>ZENAS_ATHLEISURE_DB</code> database and <code>PRODUCTS</code> schema, and activates the <code>COMPUTE_WH</code> warehouse.</p><p>The exercise works with three text files already stored in the <code>PRODUCT_METADATA</code> internal stage. These files are queried directly from the stage rather than being loaded into Snowflake tables.</p>

##### 2. Inspect the PRODUCT_METADATA Stage

<p>The <code>LIST</code> command displays information about the files currently available in the <code>PRODUCT_METADATA</code> stage. It returns one row for each staged file and allows us to verify that the required files are available before attempting to query them.</p><p>Importantly, <code>LIST</code> displays <strong>file metadata</strong> rather than reading the actual contents of the files.</p><p><strong>Purpose:</strong><br>To confirm that the required source files exist in the internal stage.<br></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788606556234_Inspect_the_PRODUCT_METADATA_Stage_Hj8234i0W.png)

```sql
LIST @ZENAS_ATHLEISURE_DB.PRODUCTS.PRODUCT_METADATA; 
```

##### 3. Query One File at a Time

<p>This query directly reads the <code>product_coordination_suggestions.txt</code> file from the internal stage.</p><p>By adding the exact filename after the stage name, we isolate a single file for investigation. <code>$1</code> represents the first field returned from the staged file. This allows us to inspect how Snowflake initially interprets the file before defining a custom file format.</p><p><strong>Purpose:</strong><br>To examine the raw content of an individual staged file and understand how Snowflake interprets it.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788606566703_Query_One_File_at_a_Time_jyPvLK7MI.png)

```sql
SELECT $1
 FROM @PRODUCT_METADATA/product_coordination_suggestions.txt;
```

##### 4. Why the Raw Output Looks Strange

<ol><li><p><span style="color: rgb(0, 0, 0);">Without an explicit file format, Snowflake assumes a common CSV-style structure.</span></p></li><li><p><span style="color: rgb(0, 0, 0);">The default field delimiter is a comma.</span></p></li><li><p><span style="color: rgb(0, 0, 0);">The default record delimiter is a conventional line ending.</span></p></li><li><p><span style="color: rgb(0, 0, 0);">This file uses unusual delimiters, so Snowflake initially returns one long value.</span><br></p></li></ol><table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(234, 242, 248);"><p><span style="color: rgb(0, 0, 0);"><strong>Engineering habit: </strong>Inspect unknown files in a text editor. Do not use Excel or Google Sheets because they may interpret or alter delimiters automatically.</span></p></td></tr></tbody></table><p></p>

##### 5. File Format Experiment 1: Caret as Record Delimiter

<p>This code creates <code>ZMD_FILE_FORMAT_1</code> as a CSV file format and treats the caret character (<code>^</code>) as the <strong>record delimiter</strong>.</p><p>The file is then queried using this format to test whether the caret correctly separates individual records. This is an exploratory step used to understand the structure of the source file.</p><p><strong>Purpose:</strong><br>To test the theory that the caret character separates rows in the product coordination file.</p>

```sql
CREATE OR REPLACE FILE FORMAT ZMD_FILE_FORMAT_1
 TYPE = CSV
 RECORD_DELIMITER = '^';

 SELECT $1
 FROM @PRODUCT_METADATA/product_coordination_suggestions.txt
 (FILE_FORMAT => ZMD_FILE_FORMAT_1);
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788606596886_File_Format_Experiment_1_Caret_as_Record_Delimiter_w94TkbCQB.png)

##### 6. File Format Experiment 2: Caret as Field Delimiter

<p>This code creates another file format named <code>ZMD_FILE_FORMAT_2</code>. Instead of treating the caret as a record delimiter, it treats the caret as a <strong>field delimiter</strong>.</p><p>The query requests several fields using <code>$1</code>, <code>$2</code>, <code>$3</code>, and so on. This experiment helps determine whether the caret separates columns rather than rows.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788606606872_File_Format_Experiment_2_Caret_as_Field_Delimiter_9uaTLx767.png)

```sql
CREATE OR REPLACE FILE FORMAT ZMD_FILE_FORMAT_2
 TYPE = CSV
 FIELD_DELIMITER = '^';

 SELECT $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11
 FROM @PRODUCT_METADATA/product_coordination_suggestions.txt
 (FILE_FORMAT => ZMD_FILE_FORMAT_2);
```

##### 7. Create the Correct Product Coordination File Format

```sql
CREATE OR REPLACE FILE FORMAT ZMD_FILE_FORMAT_3
 TYPE = CSV
 FIELD_DELIMITER = '='
 RECORD_DELIMITER = '^'
 TRIM_SPACE = TRUE;

 SELECT $1, $2
 FROM @PRODUCT_METADATA/product_coordination_suggestions.txt
 (FILE_FORMAT => ZMD_FILE_FORMAT_3);

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788606618358_Create_the_Correct_Product_Coordination_File_Format_BCFaGwX6K.png)

<p>After testing the previous two theories, this code creates <code>ZMD_FILE_FORMAT_3</code> using the correct delimiter configuration.</p><p>The equals sign (<code>=</code>) is configured as the <strong>field delimiter</strong>, while the caret (<code>^</code>) is configured as the <strong>record delimiter</strong>. <code>TRIM_SPACE = TRUE</code> is also enabled to remove unnecessary surrounding spaces.</p><p>When the source file is queried using this format, the expected result is 10 rows with two fields: the first containing product codes and the second containing values such as <code>Yes</code>, <code>No</code>, or <code>Maybe</code>.</p><p></p><p></p><p><strong>Purpose:</strong><br>To correctly parse the product coordination file into rows and columns.</p>

<table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(234, 242, 248);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result: </strong>10 rows. $1 contains product codes. $2 contains Yes, No or Maybe.</span></p></td></tr></tbody></table><p><span style="color: rgb(0, 0, 0);">&nbsp;</span></p><table style="width: 593px;"><colgroup><col style="width: 142px;"><col style="width: 113px;"><col style="width: 113px;"><col style="width: 108px;"><col style="width: 117px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="142" style="background-color: rgb(31, 78, 121);"><p><span style="color: rgb(255, 255, 255);"><strong>Format</strong></span></p></td><td colspan="1" rowspan="1" colwidth="113" style="background-color: rgb(31, 78, 121);"><p><span style="color: rgb(255, 255, 255);"><strong>Field delimiter</strong></span></p></td><td colspan="1" rowspan="1" colwidth="113" style="background-color: rgb(31, 78, 121);"><p><span style="color: rgb(255, 255, 255);"><strong>Record delimiter</strong></span></p></td><td colspan="1" rowspan="1" colwidth="108" style="background-color: rgb(31, 78, 121);"><p><span style="color: rgb(255, 255, 255);"><strong>Shape</strong></span></p></td><td colspan="1" rowspan="1" colwidth="117" style="background-color: rgb(31, 78, 121);"><p><span style="color: rgb(255, 255, 255);"><strong>Decision</strong></span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="142"><p><span style="color: rgb(0, 0, 0);">ZMD_FILE_FORMAT_1</span></p></td><td colspan="1" rowspan="1" colwidth="113"><p><span style="color: rgb(0, 0, 0);">default</span></p></td><td colspan="1" rowspan="1" colwidth="113"><p><span style="color: rgb(0, 0, 0);">^</span></p></td><td colspan="1" rowspan="1" colwidth="108"><p><span style="color: rgb(0, 0, 0);">many rows, 1 field</span></p></td><td colspan="1" rowspan="1" colwidth="117"><p><span style="color: rgb(0, 0, 0);">exploratory</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="142"><p><span style="color: rgb(0, 0, 0);">ZMD_FILE_FORMAT_2</span></p></td><td colspan="1" rowspan="1" colwidth="113"><p><span style="color: rgb(0, 0, 0);">^</span></p></td><td colspan="1" rowspan="1" colwidth="113"><p><span style="color: rgb(0, 0, 0);">default</span></p></td><td colspan="1" rowspan="1" colwidth="108"><p><span style="color: rgb(0, 0, 0);">1 row, many fields</span></p></td><td colspan="1" rowspan="1" colwidth="117"><p><span style="color: rgb(0, 0, 0);">exploratory</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="142"><p><span style="color: rgb(0, 0, 0);">ZMD_FILE_FORMAT_3</span></p></td><td colspan="1" rowspan="1" colwidth="113"><p><span style="color: rgb(0, 0, 0);">=</span></p></td><td colspan="1" rowspan="1" colwidth="113"><p><span style="color: rgb(0, 0, 0);">^</span></p></td><td colspan="1" rowspan="1" colwidth="108"><p><span style="color: rgb(0, 0, 0);">10 rows, 2 fields</span></p></td><td colspan="1" rowspan="1" colwidth="117"><p><span style="color: rgb(0, 0, 0);">correct</span></p></td></tr></tbody></table><p></p>

##### 8. Repurpose ZMD_FILE_FORMAT_1 for sweatsuit_sizes.txt

<p>This code recreates <code>ZMD_FILE_FORMAT_1</code> for the <code>sweatsuit_sizes.txt</code> file.</p><p>The file uses a semicolon (<code>;</code>) to separate individual records, so the file format defines the semicolon as the <code>RECORD_DELIMITER</code>. <code>TRIM_SPACE = TRUE</code> is also enabled.</p><p>The query then reads the staged file and gives the returned field the name <code>SIZES_AVAILABLE</code>. The expected data contains 18 valid sizes, although the source notes that some environments may initially return an additional empty record because of trailing CRLF characters.</p><p></p><table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(234, 242, 248);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result: </strong>18 valid sizes plus, in some environments, one empty nineteenth record caused by a trailing CRLF. Some rows may still contain invisible CRLF characters.</span></p></td></tr></tbody></table><p><strong>Purpose:</strong><br>To configure Snowflake to correctly separate individual size values stored in the staged text file.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788606685257_Repurpose_ZMD_FILE_FORMAT_1_for_sweatsuit_sizes.txt_VIHW8Tmg4.png)

```sql
CREATE OR REPLACE FILE FORMAT ZMD_FILE_FORMAT_1
 TYPE = CSV
 RECORD_DELIMITER = ';'
 TRIM_SPACE = TRUE;

 SELECT $1 AS SIZES_AVAILABLE
 FROM @PRODUCT_METADATA/sweatsuit_sizes.txt
 (FILE_FORMAT => ZMD_FILE_FORMAT_1);


```

##### 9. Repurpose ZMD_FILE_FORMAT_2 for Product-Line Data

<p>This code recreates <code>ZMD_FILE_FORMAT_2</code> for the <code>swt_product_line.txt</code> file.</p><p>For this file:</p><ul><li><p>the pipe character (<code>|</code>) separates fields;</p></li><li><p>the semicolon (<code>;</code>) separates records;</p></li><li><p><code>TRIM_SPACE</code> removes unnecessary surrounding spaces.</p></li></ul><p>The query returns three fields representing the product code, headband description, and wristband description. The expected output contains 10 rows with three populated fields.</p><table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(234, 242, 248);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result: </strong>10 rows and 3 populated fields. $1 is the product code, $2 is the headband description and $3 is the wristband description.</span></p></td></tr></tbody></table><p><strong>Purpose:</strong><br>To correctly parse the product-line file into three separate columns.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788606708683_Repurpose_ZMD_FILE_FORMAT_2_for_Product-Line_Data_KNL1VrSTF.png)

```sql
CREATE OR REPLACE FILE FORMAT ZMD_FILE_FORMAT_2
 TYPE = CSV
 FIELD_DELIMITER = '|'
 RECORD_DELIMITER = ';'
 TRIM_SPACE = TRUE;

 SELECT $1, $2, $3
 FROM @PRODUCT_METADATA/swt_product_line.txt
 (FILE_FORMAT => ZMD_FILE_FORMAT_2);
```

##### 10. Remove Hidden CRLF Characters and Empty Rows

<p>This query cleans the values returned from the sweatsuit size file.</p><p>CRLF represents carriage-return and line-feed characters that can remain inside the data when another character is being used as the actual record delimiter. The <code>REPLACE</code> function removes these hidden characters using <code>CHR(13)</code> and <code>CHR(10)</code>.</p><p>The <code>WHERE</code> condition then removes empty values from the result. The expected result is 18 clean rows without unusual spacing or an empty nineteenth record.</p><table style="width: 593px;"><colgroup><col style="width: 196px;"><col style="width: 189px;"><col style="width: 208px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="196" style="background-color: rgb(31, 78, 121);"><p><span style="color: rgb(255, 255, 255);"><strong>Character</strong></span></p></td><td colspan="1" rowspan="1" colwidth="189" style="background-color: rgb(31, 78, 121);"><p><span style="color: rgb(255, 255, 255);"><strong>ASCII value</strong></span></p></td><td colspan="1" rowspan="1" colwidth="208" style="background-color: rgb(31, 78, 121);"><p><span style="color: rgb(255, 255, 255);"><strong>Snowflake expression</strong></span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="196"><p><span style="color: rgb(0, 0, 0);">Carriage Return</span></p></td><td colspan="1" rowspan="1" colwidth="189"><p><span style="color: rgb(0, 0, 0);">13</span></p></td><td colspan="1" rowspan="1" colwidth="208"><p><span style="color: rgb(0, 0, 0);">CHR(13)</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="196"><p><span style="color: rgb(0, 0, 0);">Line Feed</span></p></td><td colspan="1" rowspan="1" colwidth="189"><p><span style="color: rgb(0, 0, 0);">10</span></p></td><td colspan="1" rowspan="1" colwidth="208"><p><span style="color: rgb(0, 0, 0);">CHR(10)</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="196"><p><span style="color: rgb(0, 0, 0);">CRLF sequence</span></p></td><td colspan="1" rowspan="1" colwidth="189"><p><span style="color: rgb(0, 0, 0);">13 + 10</span></p></td><td colspan="1" rowspan="1" colwidth="208"><p><span style="color: rgb(0, 0, 0);">CHR(13)||CHR(10)</span></p></td></tr></tbody></table><table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(234, 242, 248);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result: </strong>18 rows, no strange spacing and no empty nineteenth row.</span></p></td></tr></tbody></table><p><strong>Purpose:</strong><br>To clean unwanted line-ending characters and eliminate empty records before creating reusable views.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788606725100_Remove_Hidden_CRLF_Characters_and_Empty_Rows_z2EAiJDaC.png)

```sql
SELECT REPLACE($1, CHR(13)||CHR(10)) AS SIZES_AVAILABLE
 FROM @PRODUCT_METADATA/sweatsuit_sizes.txt
 (FILE_FORMAT => ZMD_FILE_FORMAT_1)
 WHERE SIZES_AVAILABLE <> '';
```

##### 11. Create the SWEATSUIT_SIZES View

<p>This code creates a reusable view called <code>SWEATSUIT_SIZES</code>.</p><p>Instead of requiring users to repeatedly specify the stage, file format, CRLF removal, and empty-row filtering logic, all of that processing is placed inside the view. Users can then retrieve clean size information simply by querying the view.</p><p>The expected output contains 18 rows in a single column named <code>SIZES_AVAILABLE</code>.</p><table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(234, 242, 248);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result: </strong>18 rows in one column named SIZES_AVAILABLE.</span></p></td></tr></tbody></table><p></p><p><strong>Purpose:</strong><br>To provide a simple, reusable, and clean representation of the staged sweatsuit-size data.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788606738923_Create_the_SWEATSUIT_SIZES_View_0rPO8lPk1.png)

```sql
CREATE OR REPLACE VIEW ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUIT_SIZES AS
 SELECT REPLACE($1, CHR(13)||CHR(10)) AS SIZES_AVAILABLE
 FROM @PRODUCT_METADATA/sweatsuit_sizes.txt
 (FILE_FORMAT => ZMD_FILE_FORMAT_1)
 WHERE SIZES_AVAILABLE <> '';

 SELECT *
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUIT_SIZES;
```

##### 12. Create the SWEATBAND_PRODUCT_LINE View

<table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(234, 242, 248);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result: </strong>10 rows and three clean columns. PRODUCT_CODE values such as SWT_PNK must have no hidden prefix or suffix.</span></p></td></tr></tbody></table><p>This code creates the <code>SWEATBAND_PRODUCT_LINE</code> view with three meaningful columns:</p><p><code>PRODUCT_CODE</code><br><code>HEADBAND_DESCRIPTION</code><br><code>WRISTBAND_DESCRIPTION</code></p><p>The view reads the product-line file using <code>ZMD_FILE_FORMAT_2</code>, removes CRLF characters from all three fields, and excludes empty records.</p><p>The expected result contains 10 clean rows, with product codes such as <code>SWT_PNK</code> containing no unwanted hidden prefix or suffix characters.</p><p></p><p></p><p><strong>Purpose:</strong><br>To transform the raw staged product-line file into clean, structured product information.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788606762261_Create_the_SWEATBAND_PRODUCT_LINE_View_fkdWQxotD.png)

```sql
CREATE OR REPLACE VIEW ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATBAND_PRODUCT_LINE
 (
 	PRODUCT_CODE,
 	HEADBAND_DESCRIPTION,
 	WRISTBAND_DESCRIPTION
 ) AS
 SELECT
 	REPLACE($1, CHR(13)||CHR(10)),
 	REPLACE($2, CHR(13)||CHR(10)),
 	REPLACE($3, CHR(13)||CHR(10))
 FROM @PRODUCT_METADATA/swt_product_line.txt
 (FILE_FORMAT => ZMD_FILE_FORMAT_2)
 WHERE REPLACE($1, CHR(13)||CHR(10)) <> '';

 SELECT *
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATBAND_PRODUCT_LINE;
```

##### 13. SWEATBAND_COORDINATION view

```sql
CREATE OR REPLACE VIEW ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATBAND_COORDINATION
 (
 	PRODUCT_CODE,
 	HAS_MATCHING_SWEATSUIT
 ) AS
 SELECT
 	REPLACE($1, CHR(13)||CHR(10)),
 	REPLACE($2, CHR(13)||CHR(10))
 FROM @PRODUCT_METADATA/product_coordination_suggestions.txt
 (FILE_FORMAT => ZMD_FILE_FORMAT_3)
 WHERE REPLACE($1, CHR(13)||CHR(10)) <> '';

 SELECT *
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATBAND_COORDINATION;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788606779017_SWEATBAND_COORDINATION_view_lO6qn6V11f.png)

<table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(234, 242, 248);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result: </strong>10 rows. PRODUCT_CODE contains codes such as SWT_PNK. HAS_MATCHING_SWEATSUIT contains Yes, No or Maybe.</span></p></td></tr></tbody></table><p>This code creates another reusable view called <code>SWEATBAND_COORDINATION</code>.</p><p>It reads <code>product_coordination_suggestions.txt</code> using <code>ZMD_FILE_FORMAT_3</code> and exposes two meaningful columns:</p><p><code>PRODUCT_CODE</code><br><code>HAS_MATCHING_SWEATSUIT</code></p><p>The query also removes CRLF characters and filters empty records. The expected result contains 10 rows, with matching information represented by values such as <code>Yes</code>, <code>No</code>, or <code>Maybe</code>.</p><p></p><p></p><p><strong>Purpose:</strong><br>To convert the raw coordination file into clean information that can easily be queried by other users.</p>

##### 14. Final Verification

<p>These queries verify that all three views contain the expected data before running the DORA check.</p><p>The first three queries count the records in:</p><ul><li><p><code>SWEATSUIT_SIZES</code></p></li><li><p><code>SWEATBAND_PRODUCT_LINE</code></p></li><li><p><code>SWEATBAND_COORDINATION</code></p></li></ul><p>The remaining queries specifically search for the data-quality issues that the DORA grader will check. One query looks for product codes longer than seven characters, while another checks whether any size values still begin with CRLF characters.</p><p></p><p></p><p><strong>Purpose:</strong><br>To catch any remaining parsing or cleaning problems before running the final grader.</p>

```sql
SELECT COUNT(*) AS SIZE_ROWS
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUIT_SIZES;

 SELECT COUNT(*) AS PRODUCT_LINE_ROWS
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATBAND_PRODUCT_LINE;

 SELECT COUNT(*) AS COORDINATION_ROWS
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATBAND_COORDINATION;

 SELECT *
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATBAND_PRODUCT_LINE
 WHERE LENGTH(PRODUCT_CODE) > 7;

 SELECT *
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUIT_SIZES
 WHERE LEFT(SIZES_AVAILABLE,2) = CHAR(13)||CHAR(10);
```

#### Expected output

<blockquote><h3><span style="color: rgb(0, 255, 0);"><strong><mark data-color="#000000" style="background-color: rgb(0, 0, 0); color: inherit;">Run the DORA </mark></strong></span><code>DLKW02</code><span style="color: rgb(0, 255, 0);"><strong><mark data-color="#000000" style="background-color: rgb(0, 0, 0); color: inherit;"> Check</mark></strong></span></h3></blockquote><p>This code runs the final DORA validation for the exercise.</p><p>The grader checks two specific conditions:</p><ol><li><p>No <code>PRODUCT_CODE</code> in <code>SWEATBAND_PRODUCT_LINE</code> should be longer than seven characters.</p></li><li><p>No <code>SIZES_AVAILABLE</code> value should begin with CRLF characters.</p></li></ol><p>The query counts these problems and combines the results into an <code>ACTUAL</code> value. Since correctly cleaned data should contain <strong>zero defects</strong>, the expected value is <code>0</code>.</p><p>A successful result therefore has:</p><p><strong>Actual = 0</strong><br><strong>Expected = 0</strong><br><strong>Passed = true</strong></p><p></p><table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(217, 234, 211);"><p><span style="color: rgb(0, 0, 0);"><strong>What DORA checks:</strong></span></p><p><span style="color: rgb(0, 0, 0);">1) No PRODUCT_CODE in SWEATBAND_PRODUCT_LINE is longer than 7 characters.</span></p><p><span style="color: rgb(0, 0, 0);">2) No SIZES_AVAILABLE value starts with CRLF. Passing result: actual = 0, expected = 0, passed = true.</span></p></td></tr></tbody></table><p><strong>Purpose:</strong><br>To confirm that the staged files have been parsed, cleaned, and presented correctly through the required views.</p>

```sql
SELECT GRADER(step, (actual = expected), actual, expected, description) AS GRADED_RESULTS
 FROM
 (
 	SELECT
     	'DLKW02' AS STEP,
     	(
         	SELECT SUM(TALLY)
         	FROM
         	(
             	SELECT COUNT(*) AS TALLY
             	FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATBAND_PRODUCT_LINE
             	WHERE LENGTH(PRODUCT_CODE) > 7

             	UNION

             	SELECT COUNT(*) AS TALLY
             	FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUIT_SIZES
             	WHERE LEFT(SIZES_AVAILABLE,2) = CHAR(13)||CHAR(10)
         	)
     	) AS ACTUAL,
     	0 AS EXPECTED,
     	'Leave data where it lands.' AS DESCRIPTION
 );
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1788606807602_DLKW02_fh-BL9ETsQ.png)

### Module: Unstructured Data, Directory Tables, Joins, Catalog Views and Data Lakehouse

#### Explanation

<p><span style="color: rgb(0, 0, 0);"><strong>Module outcomes</strong></span></p><p><span style="color: rgb(0, 0, 0);"><strong>Prerequisites and working context</strong></span></p><table style="width: 593px;"><colgroup><col style="width: 276px;"><col style="width: 317px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="276" style="background-color: rgb(217, 234, 247);"><p><span style="color: rgb(0, 0, 0);">Item</span></p></td><td colspan="1" rowspan="1" colwidth="317" style="background-color: rgb(217, 234, 247);"><p><span style="color: rgb(0, 0, 0);">Required value</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="276"><p><span style="color: rgb(0, 0, 0);">Role</span></p></td><td colspan="1" rowspan="1" colwidth="317"><p><span style="color: rgb(0, 0, 0);">SYSADMIN</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="276"><p><span style="color: rgb(0, 0, 0);">Database</span></p></td><td colspan="1" rowspan="1" colwidth="317"><p><span style="color: rgb(0, 0, 0);">ZENAS_ATHLEISURE_DB</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="276"><p><span style="color: rgb(0, 0, 0);">Schema</span></p></td><td colspan="1" rowspan="1" colwidth="317"><p><span style="color: rgb(0, 0, 0);">PRODUCTS</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="276"><p><span style="color: rgb(0, 0, 0);">Internal stage</span></p></td><td colspan="1" rowspan="1" colwidth="317"><p><span style="color: rgb(0, 0, 0);">SWEATSUITS with Directory Table enabled</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="276"><p><span style="color: rgb(0, 0, 0);">Existing views</span></p></td><td colspan="1" rowspan="1" colwidth="317"><p><span style="color: rgb(0, 0, 0);">SWEATBAND_COORDINATION, SWEATBAND_PRODUCT_LINE, SWEATSUIT_SIZES</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="276"><p><span style="color: rgb(0, 0, 0);">Expected prerequisite row counts</span></p></td><td colspan="1" rowspan="1" colwidth="317"><p><span style="color: rgb(0, 0, 0);">10, 10 and 18</span></p></td></tr></tbody></table><p></p>

#### Overview

<p> </p>

#### Flow

```json
[
  {
    "id": "c5a66a8b4e",
    "label": "Verify the prerequisite views",
    "type": "process"
  },
  {
    "id": "de72e0b23c",
    "label": "Understand why image files behave differently",
    "type": "decision"
  },
  {
    "id": "e6c309f55c",
    "label": "Explore built-in staged-file metadata columns",
    "type": "process"
  },
  {
    "id": "08db479f79",
    "label": "Query the Directory Table",
    "type": "process"
  },
  {
    "id": "29505af58b",
    "label": "Apply functions to Directory Table columns",
    "type": "process"
  },
  {
    "id": "47137684dc",
    "label": "Join the Directory Table with an internal product table",
    "type": "process"
  },
  {
    "id": "41a602bee1",
    "label": "Insert all 10 product records",
    "type": "io"
  },
  {
    "id": "fce6a259d3",
    "label": "Join on the common filename",
    "type": "process"
  },
  {
    "id": "2729629bbd",
    "label": "Create the PRODUCT_LIST view",
    "type": "process"
  },
  {
    "id": "f603e6f42c",
    "label": "Create all product-size combinations with a CROSS JOIN",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Verify the prerequisite views

<p><span style="color: rgb(0, 0, 0);">1. &nbsp; &nbsp; &nbsp; Open Projects &gt; Worksheets and create or open a SQL worksheet.</span></p><p><span style="color: rgb(0, 0, 0);">2. &nbsp; &nbsp; &nbsp; Set the role, database and schema using the context SQL Below.</span></p><p><span style="color: rgb(0, 0, 0);">3. &nbsp; &nbsp; &nbsp; Run each verification query separately.</span></p><p><span style="color: rgb(0, 0, 0);">4. &nbsp; &nbsp; &nbsp; Confirm the exact row counts before continuing.</span></p><table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result<br></strong>SWEATBAND_COORDINATION returns 10 rows, SWEATBAND_PRODUCT_LINE returns 10 rows, and SWEATSUIT_SIZES returns 18 rows.</span></p></td></tr></tbody></table><p></p>

```sql
SELECT PRODUCT_CODE, HAS_MATCHING_SWEATSUIT
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATBAND_COORDINATION;

 SELECT PRODUCT_CODE, HEADBAND_DESCRIPTION, WRISTBAND_DESCRIPTION
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATBAND_PRODUCT_LINE;

 SELECT SIZES_AVAILABLE
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUIT_SIZES;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788608889270_Verify_the_prerequisite_views_yRFpQUAVB.png)

##### 2. Understand why image files behave differently

<p><span style="color: rgb(0, 0, 0);">The PRODUCT_METADATA stage contained structured text files. The SWEATSUITS stage contains PNG images, which are binary, unstructured files. Snowflake cannot interpret their bytes as delimited text columns.</span></p><p><span style="color: rgb(0, 0, 0);">5. &nbsp; &nbsp; &nbsp; List the files in the stage.</span></p><p><span style="color: rgb(0, 0, 0);">6. &nbsp; &nbsp; &nbsp; Try the familiar SELECT $1 pattern.</span></p><p><span style="color: rgb(0, 0, 0);">7. &nbsp; &nbsp; &nbsp; Observe the UTF-8 parsing error.</span></p><p><span style="color: rgb(0, 0, 0);">8. &nbsp; &nbsp; &nbsp; Do not create a file format for PNG files. File formats support CSV, JSON, XML, PARQUET, ORC and AVRO, not PNG/JPG/PDF.</span></p>

```sql
LIST @ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS;

 -- Demonstration only: this is expected to fail for PNG content.
 SELECT $1
 FROM @ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788609053253_Understand_why_image_files_behave_differently_sSZpgy6wt.png)

<table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(252, 228, 214);"><p><span style="color: rgb(0, 0, 0);"><strong>Why the error occurs<br></strong>Snowflake attempts to decode the binary PNG bytes as text and encounters invalid UTF-8 characters. This confirms that the SELECT $1 method is the wrong tool for image contents.</span></p></td></tr></tbody></table><p></p>

##### 3. Explore built-in staged-file metadata columns

<p><span style="color: rgb(0, 0, 0);">9. &nbsp; &nbsp; &nbsp; Query one image file using METADATA$FILENAME and METADATA$FILE_ROW_NUMBER.</span></p><p><span style="color: rgb(0, 0, 0);">10. &nbsp; Observe that Snowflake can expose metadata even though it cannot parse the image body as text.</span></p><p><span style="color: rgb(0, 0, 0);">11. &nbsp; Create a grouped query that resembles a file inventory.</span></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788609106747_Explore_built-in_staged-file_metadata_columns_kq8_Ye8-O.png)

```sql
SELECT METADATA$FILENAME,
    	METADATA$FILE_ROW_NUMBER
 FROM @ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS/purple_sweatsuit.png;
SELECT METADATA$FILENAME AS FILE_NAME,
    	MAX(METADATA$FILE_ROW_NUMBER) AS APPROXIMATE_BINARY_ROWS
 FROM @ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS
 GROUP BY METADATA$FILENAME
 ORDER BY FILE_NAME;
```

<table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(255, 242, 204);"><p><span style="color: rgb(0, 0, 0);"><strong>Interpretation<br></strong>For binary files, FILE_ROW_NUMBER is not a business row count. It can still provide a comparative measure during exploration, but Directory Tables are the preferred solution for a clean file inventory.</span></p></td></tr></tbody></table><p></p>

##### 4. Query the Directory Table

<p><span style="color: rgb(0, 0, 0);">12. &nbsp; Confirm that the SWEATSUITS stage was created with Directory Table enabled.</span></p><p><span style="color: rgb(0, 0, 0);">13. &nbsp; Run DIRECTORY(@stage) to return one metadata row per staged file.</span></p><p><span style="color: rgb(0, 0, 0);">14. &nbsp; Review RELATIVE_PATH, SIZE, LAST_MODIFIED, MD5 and FILE_URL.</span></p><table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result<br></strong>One row per image file. The output should list the 10 PNG files and their metadata.</span></p></td></tr></tbody></table><p></p>

```sql
SELECT *
 FROM DIRECTORY(@ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS);
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788609144024_Query_the_Directory_Table_Chwdl717F.png)

##### 5. Apply functions to Directory Table columns

<p><span style="color: rgb(0, 0, 0);">Transform the technical filename into a readable product name. Snowflake allows an alias created earlier in the SELECT list to be reused by a later expression in the same SELECT.</span></p>

```sql
SELECT REPLACE(RELATIVE_PATH, '_', ' ') AS NO_UNDERSCORES_FILENAME,
    	REPLACE(NO_UNDERSCORES_FILENAME, '.png') AS JUST_WORDS_FILENAME,
    	INITCAP(JUST_WORDS_FILENAME) AS PRODUCT_NAME
 FROM DIRECTORY(@ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS);
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788609311478_Apply_functions_to_Directory_Table_columns_ideGYXWnP.png)

<table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result<br> </strong>Examples: purple_sweatsuit.png becomes Purple Sweatsuit; royal_blue_sweatsuit.png becomes Royal Blue Sweatsuit.</span></p></td></tr></tbody></table><p></p>

```sql
SELECT INITCAP(
        	REPLACE(
            	REPLACE(RELATIVE_PATH, '_', ' '),
            	'.png',
            	''
        	)
    	) AS PRODUCT_NAME,
    	RELATIVE_PATH,
    	FILE_URL
 FROM DIRECTORY(@ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS);
```

<table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(255, 242, 204);"><p><span style="color: rgb(0, 0, 0);"><strong>Build safely<br></strong>Add and test one function at a time. Keep the last working query before nesting another function.</span></p></td></tr></tbody></table><p></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788609329133_2-Apply_functions_to_Directory_Table_columns-2_G4QOptdr5.png)

##### 6. Join the Directory Table with an internal product table

```sql
CREATE OR REPLACE TABLE ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS
 (
 	COLOR_OR_STYLE VARCHAR(25),
 	FILE_NAME  	VARCHAR(50),
 	PRICE      	NUMBER(5,2)
 );


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788609352254_Join_the_Directory_Table_with_an_internal_product_table_98yI1LwBy.png)

##### 7. Insert all 10 product records

```sql
INSERT INTO ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS
 	(COLOR_OR_STYLE, FILE_NAME, PRICE)
 VALUES
 	('Burgundy',  	'burgundy_sweatsuit.png',  	65),
 	('Charcoal Grey', 'charcoal_grey_sweatsuit.png', 65),
 	('Forest Green',  'forest_green_sweatsuit.png',  64),
 	('Navy Blue', 	'navy_blue_sweatsuit.png', 	65),
 	('Orange',    	'orange_sweatsuit.png',    	65),
 	('Pink',      	'pink_sweatsuit.png',      	63),
 	('Purple',    	'purple_sweatsuit.png',    	64),
 	('Red',       	'red_sweatsuit.png',       	68),
 	('Royal Blue',	'royal_blue_sweatsuit.png',	65),
 	('Yellow',    	'yellow_sweatsuit.png',    	67);
SELECT *
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS
 ORDER BY COLOR_OR_STYLE;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788609416921_Insert_all_10_product_records_jaE4ZJwoA.png)

##### 8. Join on the common filename

<p><span style="color: rgb(0, 0, 0);">The Directory Table column RELATIVE_PATH contains values such as purple_sweatsuit.png. The internal table column FILE_NAME contains the same filename. Use those columns as the join condition.</span></p><p><br></p>

```sql
SELECT d.RELATIVE_PATH,
    	d.FILE_URL,
    	s.COLOR_OR_STYLE,
    	s.FILE_NAME,
    	s.PRICE
 FROM DIRECTORY(@ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS) d
 JOIN ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS s
   ON d.RELATIVE_PATH = s.FILE_NAME
 ORDER BY s.COLOR_OR_STYLE;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788609458783_Join_on_the_common_filename_a8iOUi4yI.png)

<table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result<br></strong>10 joined rows. Each row combines image metadata with the product color/style and price.</span></p></td></tr></tbody></table><p></p>

##### 9. Create the PRODUCT_LIST view

```sql
CREATE OR REPLACE VIEW ZENAS_ATHLEISURE_DB.PRODUCTS.PRODUCT_LIST AS
 SELECT INITCAP(
        	REPLACE(
            	REPLACE(d.RELATIVE_PATH, '_', ' '),
            	'.png',
            	''
        	)
    	) AS PRODUCT_NAME,
    	s.FILE_NAME,
    	s.COLOR_OR_STYLE,
    	s.PRICE,
    	d.FILE_URL
 FROM DIRECTORY(@ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS) d
 JOIN ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS s
   ON d.RELATIVE_PATH = s.FILE_NAME;
SELECT *
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.PRODUCT_LIST
 ORDER BY COLOR_OR_STYLE;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788609497463_Create_the_PRODUCT_LIST_view__rCSoBjJex.png)

<table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result<br></strong>PRODUCT_LIST returns 10 rows with PRODUCT_NAME, FILE_NAME, COLOR_OR_STYLE, PRICE and FILE_URL.</span></p></td></tr></tbody></table><p></p>

##### 10. Create all product-size combinations with a CROSS JOIN

```sql
SELECT COUNT(*) AS PRODUCT_COUNT
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.PRODUCT_LIST;

 SELECT COUNT(*) AS SIZE_COUNT
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUIT_SIZES;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788609557840_Step_1_-_Verify_each_input_view_eaSUh_Bru.png)

```sql
SELECT p.PRODUCT_NAME,
    	p.FILE_NAME,
    	p.COLOR_OR_STYLE,
    	p.PRICE,
    	p.FILE_URL,
    	s.SIZES_AVAILABLE
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.PRODUCT_LIST p
 CROSS JOIN ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUIT_SIZES s;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788609567374_Step_2_-_Preview_the_Cartesian_product_5xzDhg0la.png)

```sql
CREATE OR REPLACE VIEW ZENAS_ATHLEISURE_DB.PRODUCTS.CATALOG AS
 SELECT p.PRODUCT_NAME,
    	p.FILE_NAME,
    	p.COLOR_OR_STYLE,
    	p.PRICE,
    	p.FILE_URL,
    	s.SIZES_AVAILABLE
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.PRODUCT_LIST p
 CROSS JOIN ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUIT_SIZES s;
SELECT COUNT(*) AS CATALOG_ROW_COUNT
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.CATALOG;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788609578082_Step_3_-_Create_the_CATALOG_view_dAl1jxsmB.png)

<table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result<br></strong>CATALOG_ROW_COUNT = 180.</span></p></td></tr></tbody></table><p></p>

#### Expected output

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#434343" style="background-color: rgb(67, 67, 67); color: inherit;">DORA DLKW03</mark></strong></span></p><p><span style="color: rgb(0, 0, 0);"><strong>Cross-joined view exists</strong></span></p>

```sql
SELECT GRADER(step, (actual = expected), actual, expected, description) AS GRADED_RESULTS
 FROM
 (
 	SELECT 'DLKW03' AS STEP,
        	(SELECT COUNT(*)
         	FROM ZENAS_ATHLEISURE_DB.PRODUCTS.CATALOG) AS ACTUAL,
        	180 AS EXPECTED,
        	'Cross-joined view exists' AS DESCRIPTION
 );
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1788609594981_DLKW03_FLJ55sM80v.png)

### Module: Understand the Data Lake and Data Lakehouse pattern

#### Explanation

<p><span style="color: rgb(0, 0, 0);">A Data Lake stores data in a natural or less-processed state, often outside traditional Snowflake tables. In this module, text files and images remain staged while Snowflake accesses them through file formats, views and Directory Tables.</span></p><table style="width: 592px;"><colgroup><col style="width: 195px;"><col style="width: 204px;"><col style="width: 193px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="195" style="background-color: rgb(217, 234, 247);"><p><span style="color: rgb(0, 0, 0);">Pattern</span></p></td><td colspan="1" rowspan="1" colwidth="204" style="background-color: rgb(217, 234, 247);"><p><span style="color: rgb(0, 0, 0);">Where data lives</span></p></td><td colspan="1" rowspan="1" colwidth="193" style="background-color: rgb(217, 234, 247);"><p><span style="color: rgb(0, 0, 0);">How Snowflake accesses it</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="195"><p><span style="color: rgb(0, 0, 0);">Data Warehouse</span></p></td><td colspan="1" rowspan="1" colwidth="204"><p><span style="color: rgb(0, 0, 0);">Native Snowflake tables</span></p></td><td colspan="1" rowspan="1" colwidth="193"><p><span style="color: rgb(0, 0, 0);">Standard SQL on loaded data</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="195"><p><span style="color: rgb(0, 0, 0);">Data Lake</span></p></td><td colspan="1" rowspan="1" colwidth="204"><p><span style="color: rgb(0, 0, 0);">Files in internal/external storage</span></p></td><td colspan="1" rowspan="1" colwidth="193"><p><span style="color: rgb(0, 0, 0);">Stages, file formats, Directory Tables and SQL</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="195"><p><span style="color: rgb(0, 0, 0);">Data Lakehouse</span></p></td><td colspan="1" rowspan="1" colwidth="204"><p><span style="color: rgb(0, 0, 0);">Combination of loaded and non-loaded data</span></p></td><td colspan="1" rowspan="1" colwidth="193"><p><span style="color: rgb(0, 0, 0);">Joins and views across both worlds</span></p></td></tr></tbody></table><table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(255, 242, 204);"><p><span style="color: rgb(0, 0, 0);"><strong>Module example<br></strong>The internal SWEATSUITS table is loaded structured data. The Directory Table represents non-loaded image files. PRODUCT_LIST joins them together, demonstrating a Data Lakehouse-style pattern.</span></p></td></tr></tbody></table><p></p>

#### Overview

<p> </p>

#### Flow

```json
[
  {
    "id": "1b559f6ab8",
    "label": "Create the upsell mapping table",
    "type": "process"
  },
  {
    "id": "fb60f58d9b",
    "label": "Create CATALOG_FOR_WEBSITE",
    "type": "io"
  },
  {
    "id": "ead6510362",
    "label": "Verify the website view",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Create the upsell mapping table

```sql
CREATE OR REPLACE TABLE ZENAS_ATHLEISURE_DB.PRODUCTS.UPSELL_MAPPING
 (
 	SWEATSUIT_COLOR_OR_STYLE VARCHAR(25),
 	UPSELL_PRODUCT_CODE  	VARCHAR(10)
 );
INSERT INTO ZENAS_ATHLEISURE_DB.PRODUCTS.UPSELL_MAPPING
 	(SWEATSUIT_COLOR_OR_STYLE, UPSELL_PRODUCT_CODE)
 VALUES
 	('Charcoal Grey', 'SWT_GRY'),
 	('Forest Green',  'SWT_FGN'),
 	('Orange',    	'SWT_ORG'),
 	('Pink',      	'SWT_PNK'),
 	('Red',       	'SWT_RED'),
 	('Yellow',    	'SWT_YLW');


SELECT *
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.UPSELL_MAPPING
 ORDER BY SWEATSUIT_COLOR_OR_STYLE;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788610408162_Create_the_upsell_mapping_table_wrCthzvCJ.png)

##### 2. Create CATALOG_FOR_WEBSITE

<p><span style="color: rgb(0, 0, 0);">This view prepares one website-ready row per sweatsuit. It aggregates the 18 sizes into a single list, generates a temporary image URL and adds an upsell description.</span></p>

```sql
CREATE OR REPLACE VIEW ZENAS_ATHLEISURE_DB.PRODUCTS.CATALOG_FOR_WEBSITE AS
SELECT
	c.COLOR_OR_STYLE,
	c.PRICE,
	c.FILE_URL,
	GET_PRESIGNED_URL(
    	@ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATSUITS,
    	REPLACE(c.FILE_URL, '%2e', '.'),
    	3600
	) AS PRESIGNED_FILE_URL,
	c.SIZE_LIST,
	COALESCE(
    	'Consider: ' || spl.HEADBAND_DESCRIPTION || ' & ' ||
    	spl.WRISTBAND_DESCRIPTION,
    	'Consider: White, Black or Grey Sweat Accessories'
	) AS UPSELL_PRODUCT_DESC
FROM
(
	SELECT
    	COLOR_OR_STYLE,
    	PRICE,
    	FILE_URL,
    	LISTAGG(SIZES_AVAILABLE, ' | ')
        	WITHIN GROUP (ORDER BY SIZES_AVAILABLE) AS SIZE_LIST
	FROM ZENAS_ATHLEISURE_DB.PRODUCTS.CATALOG
	GROUP BY
    	COLOR_OR_STYLE,
    	PRICE,
    	FILE_URL
) c
LEFT JOIN ZENAS_ATHLEISURE_DB.PRODUCTS.UPSELL_MAPPING u
	ON u.SWEATSUIT_COLOR_OR_STYLE = c.COLOR_OR_STYLE
LEFT JOIN ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATBAND_COORDINATION sc
	ON sc.PRODUCT_CODE = u.UPSELL_PRODUCT_CODE
LEFT JOIN ZENAS_ATHLEISURE_DB.PRODUCTS.SWEATBAND_PRODUCT_LINE spl
	ON spl.PRODUCT_CODE = sc.PRODUCT_CODE

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788610431813_Create_CATALOG_FOR_WEBSITE_ysVO5p7gM.png)

<h2><span style="color: rgb(0, 0, 0);"><strong>Step 2 - Understand the important functions</strong></span></h2><table style="width: 593px;"><colgroup><col style="width: 303px;"><col style="width: 290px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="303" style="background-color: rgb(217, 234, 247);"><p><span style="color: rgb(0, 0, 0);">Function or join</span></p></td><td colspan="1" rowspan="1" colwidth="290" style="background-color: rgb(217, 234, 247);"><p><span style="color: rgb(0, 0, 0);">Purpose</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="303"><p><span style="color: rgb(0, 0, 0);">LISTAGG</span></p></td><td colspan="1" rowspan="1" colwidth="290"><p><span style="color: rgb(0, 0, 0);">Combines 18 size rows into one pipe-separated SIZE_LIST per product.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="303"><p><span style="color: rgb(0, 0, 0);">GET_PRESIGNED_URL</span></p></td><td colspan="1" rowspan="1" colwidth="290"><p><span style="color: rgb(0, 0, 0);">Creates a temporary URL for the staged image. 3600 means the URL is valid for one hour.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="303"><p><span style="color: rgb(0, 0, 0);">LEFT JOIN UPSELL_MAPPING</span></p></td><td colspan="1" rowspan="1" colwidth="290"><p><span style="color: rgb(0, 0, 0);">Keeps all sweatsuits, including products with no special upsell mapping.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="303"><p><span style="color: rgb(0, 0, 0);">LEFT JOIN coordination/product-line views</span></p></td><td colspan="1" rowspan="1" colwidth="290"><p><span style="color: rgb(0, 0, 0);">Retrieves the matching headband and wristband descriptions.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="303"><p><span style="color: rgb(0, 0, 0);">COALESCE</span></p></td><td colspan="1" rowspan="1" colwidth="290"><p><span style="color: rgb(0, 0, 0);">Uses the specific suggestion when available; otherwise uses the default White/Black/Grey suggestion.</span></p></td></tr></tbody></table><p></p>

##### 3. Verify the website view

<table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result<br></strong>10 website-ready product rows. Six mapped colors receive specific upsell descriptions; the remaining colors receive the default suggestion.</span></p></td></tr></tbody></table><p></p>

```sql
SELECT COLOR_OR_STYLE,
    	PRICE,
    	SIZE_LIST,
    	UPSELL_PRODUCT_DESC
 FROM ZENAS_ATHLEISURE_DB.PRODUCTS.CATALOG_FOR_WEBSITE
 ORDER BY COLOR_OR_STYLE;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788610478595_Verify_the_website_view_nAVtADimz.png)

#### Expected output

<p><span style="color: rgb(0, 0, 0);"><strong>DORA DLKW04 - Relentlessly resourceful</strong></span></p><table style="width: 594px;"><colgroup><col style="width: 594px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="594" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(0, 0, 0);"><strong>Expected result<br></strong>ACTUAL = 6 and the DORA result passes. The six specifically mapped products do not contain the default phrase fragment used by the other products.</span></p></td></tr></tbody></table><p></p>

```text
SELECT GRADER(step, (actual = expected), actual, expected, description) AS GRADED_RESULTS
 FROM
 (
 	SELECT 'DLKW04' AS STEP,
        	(SELECT COUNT(*)
         	FROM ZENAS_ATHLEISURE_DB.PRODUCTS.CATALOG_FOR_WEBSITE
         	WHERE UPSELL_PRODUCT_DESC NOT LIKE '%e, Bl%') AS ACTUAL,
        	6 AS EXPECTED,
        	'Relentlessly resourceful' AS DESCRIPTION
 );


```

![](https://ik.imagekit.io/atominc/labdocs/modules/1788610498624_DLKW04_yI8cxqgoQ.png)

### Module: Challenge Lab

#### Explanation

<p>This challenge introduces the foundational objects used to organize and explore data lake files in Snowflake. You will create a dedicated database and schema, define internal stages for GeoJSON and Parquet files, upload the sample trail data, create reusable file formats, and query those staged files directly before loading them into tables. The final DORA check confirms that two stages and two file formats exist in your challenge database.</p>

#### Overview

<p>Learning objectives</p><p>• Work in the SYSADMIN role and confirm the current database and schema.</p><p>• Create the MELS_SMOOTHIE_CHALLENGE_DB database and TRAILS schema.</p><p>• Create two internal named stages for GeoJSON and Parquet trail files.</p><p>• Upload extracted .geojson files and cherry_creek_trail.parquet to their matching stages.</p><p>• Define JSON and Parquet file formats and query the staged files.</p><p>• Verify four Snowflake objects with DORA DLKW05 without editing the grader.</p><p></p>

#### Flow

```json
[]
```

#### Procedure

##### 1. Set the SYSADMIN role

<h2><strong>WHY THIS STEP&nbsp; </strong>Use the administrative role required in this challenge.</h2><p><strong>PROCEDURE&nbsp; </strong>Open Snowsight, open a SQL worksheet, paste the command, and run it.</p><h3></h3><p><strong>CHECKPOINT&nbsp; </strong>The current session now uses SYSADMIN.</p><p><strong>IMPORTANT&nbsp; </strong>The role must have sufficient privileges to create the required objects.</p><p></p>

```sql
USE ROLE SYSADMIN;
```

##### 2. Create the challenge database

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617069508_Step_2_Create_the_database_O60BNHe9E.png)

```sql
CREATE DATABASE IF NOT EXISTS MELS_SMOOTHIE_CHALLENGE_DB;
```

<p>WHY THIS STEP Create an isolated database for the trail-data exercise.</p><p>PROCEDURE Run the command in the worksheet. IF NOT EXISTS makes re-running the statement safe when the database already exists.</p><p>CHECKPOINT The database MELS_SMOOTHIE_CHALLENGE_DB exists.</p><p>IMPORTANT Keep the database spelling exact because later SQL and the DORA check depend on it.</p>

##### 3. Set the database context

```sql
USE DATABASE MELS_SMOOTHIE_CHALLENGE_DB;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617108467_Set_the_database_context_aqllLuOHv.png)

<p><strong>WHY THIS STEP&nbsp; </strong>Make the newly created database the default context for subsequent SQL.</p><p><strong>PROCEDURE&nbsp; </strong>Execute the statement after the database creation succeeds.</p><p><strong>CHECKPOINT&nbsp; </strong>Current database is MELS_SMOOTHIE_CHALLENGE_DB.</p><p><strong>IMPORTANT&nbsp; </strong>Changing the worksheet context prevents accidentally creating objects elsewhere.</p>

##### 4. Remove the default PUBLIC schema

```sql
DROP SCHEMA IF EXISTS PUBLIC;
```

<p><strong>WHY THIS STEP&nbsp; </strong>Follow the challenge’s required schema layout by removing PUBLIC.</p><p><strong>PROCEDURE&nbsp; </strong>Execute this only in the dedicated challenge database.</p><p><strong>CHECKPOINT&nbsp; </strong>The PUBLIC schema is absent from the challenge database.</p><p><strong>IMPORTANT&nbsp; </strong>Dropping a schema may remove objects inside it. Do not use this command in another database.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617195030_Remove_the_default_PUBLIC_schema_AFjRDDm9w.png)

##### 5. Create the TRAILS schema

<p><strong>WHY THIS STEP&nbsp; </strong>Create a logical namespace for trail-related stages and formats.</p><p><strong>PROCEDURE&nbsp; </strong>Run the SQL statement.</p><h3></h3><p><strong>CHECKPOINT&nbsp; </strong>The TRAILS schema exists.</p><p><strong>IMPORTANT&nbsp; </strong>Keep the exact plural name TRAILS.</p>

```sql
CREATE SCHEMA IF NOT EXISTS TRAILS;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617258583_Create_the_TRAILS_schema_VzPHJrSa4.png)

##### 6. Set the schema context

```text
WHY THIS STEP  Set TRAILS as the active worksheet schema.
PROCEDURE  Run the command after TRAILS exists.

CHECKPOINT  Current schema is TRAILS.
IMPORTANT  A schema context makes shorter object names possible.

```

```sql
USE SCHEMA TRAILS;
```

##### 7. Confirm the current context

<p><strong>WHY THIS STEP&nbsp; </strong>Verify that later commands will target the intended role, database and schema.</p><p><strong>PROCEDURE&nbsp; </strong>Run the query and inspect all three columns in the result.</p><h3></h3><p><strong>CHECKPOINT&nbsp; </strong>SYSADMIN, MELS_SMOOTHIE_CHALLENGE_DB and TRAILS appear.</p><p><strong>IMPORTANT&nbsp; </strong>If any value differs, rerun the appropriate USE statement.</p>

```sql
SELECT
    CURRENT_ROLE(),
    CURRENT_DATABASE(),
    CURRENT_SCHEMA();
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617348169_Step_7_Confirm_the_context_5xnSEy-iC.png)

##### 8. Create the GeoJSON stage

<p><strong>WHY THIS STEP&nbsp; </strong>Create a named internal storage stage for trail GeoJSON files.</p><p><strong>PROCEDURE&nbsp; </strong>Run the command. The fully qualified name places the stage in the challenge schema.</p><h3></h3><p><strong>CHECKPOINT&nbsp; </strong>TRAILS_GEOJSON stage exists.</p><p><strong>IMPORTANT&nbsp; </strong>A stage stores data files; it is not a database table.</p>

```sql
CREATE STAGE IF NOT EXISTS
MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.TRAILS_GEOJSON;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617368732_Create_the_GeoJSON_stage_amDKWGNRE.png)

##### 9. Create the Parquet stage

<p><strong>WHY THIS STEP&nbsp; </strong>Create a second named stage dedicated to the Parquet sample.</p><p><strong>PROCEDURE&nbsp; </strong>Run the statement.</p><h3></h3><p><strong>CHECKPOINT&nbsp; </strong>TRAILS_PARQUET stage exists.</p><p><strong>IMPORTANT&nbsp; </strong>Keep GeoJSON and Parquet files in their intended separate stages.</p>

```sql
CREATE STAGE IF NOT EXISTS
MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.TRAILS_PARQUET;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617380126_Step_9_Create_the_Parquet_stage_yheu0rUPW.png)

##### 10. Verify both stages

<p><strong>WHY THIS STEP&nbsp; </strong>List named stages to confirm that both have been created.</p><p><strong>PROCEDURE&nbsp; </strong>Run the command, and inspect the name column in the result grid.</p><h3>SQL TO RUN</h3><p><span style="color: rgb(44, 55, 74);">SHOW STAGES IN SCHEMA MELS_SMOOTHIE_CHALLENGE_DB.TRAILS;</span></p><p><strong>CHECKPOINT&nbsp; </strong>TRAILS_GEOJSON and TRAILS_PARQUET are both listed.</p><p><strong>IMPORTANT&nbsp; </strong>If only one appears, rerun its CREATE STAGE statement.</p>

```sql
SHOW STAGES IN SCHEMA MELS_SMOOTHIE_CHALLENGE_DB.TRAILS;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617421858_Verify_both_stages_FfHpVKUrv.png)

##### 11. Upload the GeoJSON files

<p></p><p><a target="_blank" rel="noopener noreferrer nofollow" href="https://drive.google.com/file/d/1_K2edJlnH5Givri06lWdR2Uipu7b6qIP/view?usp=sharing"><span style="color: rgb(255, 0, 0);">geoJSON_files.zip</span></a></p><p></p><p></p><p><strong>WHY THIS STEP&nbsp; </strong>Upload the extracted trail GeoJSON inputs to the named stage.</p><p><strong>PROCEDURE&nbsp; </strong>Download and extract geoJSON_files.zip from the workshop-provided materials. In Snowsight navigate Data → Databases → MELS_SMOOTHIE_CHALLENGE_DB → TRAILS → Stages → TRAILS_GEOJSON → + Files. Select the extracted .geojson files (not the ZIP archive), follow the upload interface and use the client-side encryption option specified by the challenge.</p><p><strong>CHECKPOINT&nbsp; </strong>The extracted .geojson files are visible inside TRAILS_GEOJSON.</p><p><strong>IMPORTANT&nbsp; </strong>The PDF names geoJSON_files.zip but does not provide a direct download URL. Use the file provided by the trainer or workshop. Uploaded file count may vary.</p><p><strong><br></strong></p><p><span style="color: rgb(255, 0, 0);"><strong>Upload the extracted .geojson files, not the ZIP file.</strong></span></p><p><br></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617447976_Step_11_Upload_the_GeoJSON_files_Xd96X2eoS.png)

##### 12. Upload the Parquet file

<p></p><p><strong>WHY THIS STEP&nbsp; </strong>Upload the extracted trail GeoJSON inputs to the named stage.</p><p><strong>PROCEDURE&nbsp; </strong>Download and extract geoJSON_files.zip from the workshop-provided materials. In Snowsight navigate Data → Databases</p><p>→ MELS_SMOOTHIE_CHALLENGE_DB</p><p>→ TRAILS</p><p>→ Stages</p><p>→ TRAILS_PARQUET</p><p>→ + Files.</p><p>Select the extracted .geojson files (not the ZIP archive), follow the upload interface and use the client-side encryption option specified by the challenge.</p><p></p><p><br></p><p><span style="color: rgb(0, 0, 0);">Upload:</span></p><h2><a target="_blank" rel="noopener noreferrer nofollow" href="https://drive.google.com/file/d/1NKt03eX501Ext8ZWYHF_r9tBFAf6QAOo/view?usp=sharing"><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">cherry_creek_trail.parquet</mark></a></h2><p><br></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617468819_Step_12_Upload_the_Parquet_file_2SqsBYnY3.png)

##### 13. Verify the uploaded files

<p><strong>WHY THIS STEP</strong><span><strong>&nbsp; </strong></span>Confirm the file is addressable by a SQL stage reference.</p><p><strong>PROCEDURE</strong><span><strong>&nbsp; </strong></span>Run the command and inspect the listed files.</p><h3></h3><p><strong>CHECKPOINT</strong><span><strong>&nbsp; </strong></span>The results include cherry_creek_trail.parquet.</p><p><strong>IMPORTANT</strong><span><strong>&nbsp; </strong></span>If no rows appear, verify the upload completed and you chose the intended stage.</p>

```sql
LIST @MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.TRAILS_PARQUET;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617504179_Step_13_Verify_the_uploaded_files_RfHTEdJtC.png)

<p><span style="color: rgb(0, 0, 0);">The command must show cherry_creek_trail.parquet</span></p><p><br></p>

##### 14. Create the JSON file format

<p><strong>WHY THIS STEP&nbsp; </strong>Tell Snowflake how to interpret JSON-formatted staged files.</p><p><strong>PROCEDURE&nbsp; </strong>Run the SQL. GeoJSON is based on JSON, so this format supports previewing its content.</p><h3></h3><p><strong>CHECKPOINT&nbsp; </strong>FF_JSON is created.</p><p><strong>IMPORTANT&nbsp; </strong>The file format is a schema object that can be reused in staged queries.</p>

```sql
CREATE FILE FORMAT IF NOT EXISTS
MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.FF_JSON
TYPE = JSON;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617527084_Step_14_Create_the_JSON_file_format_N-S55xpFd.png)

##### 15. Create the Parquet file format

<p><strong>WHY THIS STEP&nbsp; </strong>Define the reader Snowflake will use for Parquet objects.</p><p><strong>PROCEDURE&nbsp; </strong>Run the SQL statement.</p><h3></h3><p><strong>CHECKPOINT&nbsp; </strong>FF_PARQUET is created.</p><p><strong>IMPORTANT&nbsp; </strong>Parquet is a columnar data format; this command defines how staged file content is interpreted.</p>

```sql
CREATE FILE FORMAT IF NOT EXISTS
MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.FF_PARQUET
TYPE = PARQUET;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617544500_Step_15_Create_the_Parquet_file_format_6uphwUbLi.png)

##### 16. Verify the file formats

<p><strong>WHY THIS STEP&nbsp; </strong>Confirm that both expected format objects were created.</p><p><strong>PROCEDURE&nbsp; </strong>Run the statement and review the object-name column.</p><h3></h3><p></p><p><strong>CHECKPOINT&nbsp; </strong>FF_JSON and FF_PARQUET are listed.</p><p><strong>IMPORTANT&nbsp; </strong>The final DORA test counts file formats as well as stages.</p>

```sql
SHOW FILE FORMATS IN SCHEMA

MELS_SMOOTHIE_CHALLENGE_DB.TRAILS;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617561764_Step_16_Verify_the_file_formats_8zEShHjKo.png)

```text
SHOW FILE FORMATS IN SCHEMA
MELS_SMOOTHIE_CHALLENGE_DB.TRAILS;


```

##### 17. Test the Parquet file

<p><strong>WHY THIS STEP&nbsp; </strong>Query staged Parquet content directly to verify that the stage and format work together.</p><p><strong>PROCEDURE&nbsp; </strong>Run the SQL. The @ prefix addresses the stage; FILE_FORMAT tells Snowflake how to parse the object.</p><h3></h3><p><strong>CHECKPOINT&nbsp; </strong>The results grid displays rows from the Parquet trail file.</p><p><strong>IMPORTANT&nbsp; </strong>This previews staged file records without requiring a permanent table.</p>

```sql
SELECT *
FROM @MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.TRAILS_PARQUET
(
    FILE_FORMAT =>
        MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.FF_PARQUET
);
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617581937_Step_17_Test_the_Parquet_file_6JKFqiLpl.png)

##### 18. Test the GeoJSON files

<p><strong>WHY THIS STEP&nbsp; </strong>Read the staged trail GeoJSON records by applying the JSON format.</p><p><strong>PROCEDURE&nbsp; </strong>Run the query and check the results.</p><h3></h3><p><strong>CHECKPOINT&nbsp; </strong>Rows representing the GeoJSON input files appear.</p><p><strong>IMPORTANT&nbsp; </strong>The exact number of rows depends on the supplied .geojson files.</p>

```sql
SELECT *
FROM @MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.TRAILS_GEOJSON
(
    FILE_FORMAT =>
        MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.FF_JSON
);

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1788617593918_Step_18_Test_the_GeoJSON_files_hqGXUNx5y.png)

#### Expected output

<h2><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span><br><span style="color: rgb(0, 0, 0);"><strong>Run DORA </strong></span><span style="color: rgb(24, 128, 56);"><strong>DLKW05</strong></span></h2><p><span style="color: rgb(0, 0, 0);">Expected:</span></p><p><span style="color: rgb(0, 0, 0);">Actual &nbsp; = 4</span></p><p><span style="color: rgb(0, 0, 0);">Expected = 4</span></p><p><span style="color: rgb(0, 0, 0);">Passed &nbsp; = TRUE</span></p><p><br></p>

```text
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from
(
SELECT
'DLKW05' as step
 ,( select sum(tally)
   from
     (select count(*) as tally
      from mels_smoothie_challenge_db.information_schema.stages 
      union all
      select count(*) as tally
      from mels_smoothie_challenge_db.information_schema.file_formats)) as actual
 ,4 as expected
 ,'Camila\'s Trail Data is Ready to Query' as description
 );
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1788617703407_DLKW05_k0gc5Xqaf.png)

## Lab: DATA LAKE 2

### Module: Semi-Structured & Geospatial Data

#### Explanation

<p>To process and analyse semi-structured and geospatial data in Snowflake by extracting information from Parquet and GeoJSON files, creating database views, and generating geographical representations using WKT formats.</p><p>Semi-structured data is a type of data that does not follow a fixed tabular structure but contains organizational elements such as keys, values, and nested objects. Common examples include JSON, XML, and Parquet files.</p><p>Geospatial data represents geographical locations and shapes using coordinates such as latitude and longitude. Snowflake supports the processing of semi-structured and geospatial data through SQL queries.</p>

#### Overview

<p>In this experiment, trail data stored in Parquet and GeoJSON formats is processed to extract geographical coordinates, create structured views, and generate point and line representations of trail locations.</p>

#### Flow

```json
[
  {
    "id": "9ee746b2da",
    "label": "Parse the Parquet data",
    "type": "start"
  },
  {
    "id": "24cbdd40c1",
    "label": "Extract the trail columns",
    "type": "start"
  },
  {
    "id": "d8a385e747",
    "label": "Create the CHERRY_CREEK_TRAIL view",
    "type": "process"
  },
  {
    "id": "b8654262cd",
    "label": "Verify the view",
    "type": "process"
  },
  {
    "id": "c1fca11970",
    "label": "Create WKT points and lines",
    "type": "process"
  },
  {
    "id": "58a6a455e5",
    "label": "Create a 10-point LINESTRING",
    "type": "process"
  },
  {
    "id": "8d089ab167",
    "label": "Create the longer trail",
    "type": "process"
  },
  {
    "id": "92045dd3e9",
    "label": "Extract the nested GeoJSON fields",
    "type": "decision"
  },
  {
    "id": "36dcaadd48",
    "label": "Create the DENVER_AREA_TRAILS view",
    "type": "process"
  },
  {
    "id": "4b05229359",
    "label": "Verify the DENVER_AREA_TRAILS View",
    "type": "io"
  }
]
```

#### Procedure

##### 1. Parse the Parquet data

```sql
SELECT *
FROM @MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.TRAILS_PARQUET
(
    FILE_FORMAT =>
        MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.FF_PARQUET
);

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792477180623_Parse_the_Parquet_data_joCbPZIUH.png)

<p>The Parquet file containing geographical trail data is accessed using Snowflake SQL. The file is stored in an external or internal stage and is read using the specified Parquet file format. This step helps inspect the nested structure and understand the available data fields.</p>

##### 2. Extract the trail columns

<p>The required trail information is extracted from the Parquet file using SQL queries. Fields such as point ID, trail name, latitude, and longitude are selected and converted into appropriate data types. The extracted records are arranged according to their point IDs to maintain the sequence of trail locations.</p><p></p><p></p><p><span style="color: rgb(0, 0, 0);">Use the workshop mapping exactly. The source fields appear to be misleadingly named, so </span><span style="color: rgb(24, 128, 56);">latitude</span><span style="color: rgb(0, 0, 0);"> becomes </span><span style="color: rgb(24, 128, 56);">LNG</span><span style="color: rgb(0, 0, 0);"> and </span><span style="color: rgb(24, 128, 56);">longitude</span><span style="color: rgb(0, 0, 0);"> becomes </span><span style="color: rgb(24, 128, 56);">LAT</span><span style="color: rgb(0, 0, 0);">.</span></p>

```sql
SELECT
    $1:sequence_1 AS POINT_ID,
    $1:trail_name::VARCHAR AS TRAIL_NAME,
    $1:latitude::NUMBER(11,8) AS LNG,
    $1:longitude::NUMBER(11,8) AS LAT
FROM @MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.TRAILS_PARQUET
(
    FILE_FORMAT =>
        MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.FF_PARQUET
)
ORDER BY POINT_ID;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792477226932_Extract_the_trail_columns_Siuhm5FZl.png)

##### 3. Create the CHERRY_CREEK_TRAIL view

<p>A database view named <code>CHERRY_CREEK_TRAIL</code> is created to organize the extracted trail information. The view contains point identification, trail name, geographical coordinates, and coordinate pairs. It provides a structured representation of the Parquet data for further geospatial processing.</p><p></p><p></p><p><span style="color: rgb(24, 128, 56);">ORDER BY</span><span style="color: rgb(0, 0, 0);"> is better placed in the query that consumes the view rather than inside the view.</span></p>

```sql
CREATE OR REPLACE VIEW
MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.CHERRY_CREEK_TRAIL AS
SELECT
    $1:sequence_1 AS POINT_ID,
    $1:trail_name::VARCHAR AS TRAIL_NAME,
    $1:latitude::NUMBER(11,8) AS LNG,
    $1:longitude::NUMBER(11,8) AS LAT,
    LNG || ' ' || LAT AS COORD_PAIR
FROM @MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.TRAILS_PARQUET
(
    FILE_FORMAT =>
        MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.FF_PARQUET
);

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792477254735_Create_the_CHERRY_CREEK_TRAIL_view_sNmz-pdh4s.png)

##### 4. Verify the view

```sql
SELECT *
FROM MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.CHERRY_CREEK_TRAIL
ORDER BY POINT_ID;

```

<p>The created <code>CHERRY_CREEK_TRAIL</code> view is verified by retrieving its records using an SQL query. The output is checked to ensure that all required columns, including point ID, trail name, longitude, latitude, and coordinate pair, are present.</p><p></p><p><span style="color: rgb(0, 0, 0);">Expected columns:</span></p><p><span style="color: rgb(0, 0, 0);">POINT_ID</span></p><p><span style="color: rgb(0, 0, 0);">TRAIL_NAME</span></p><p><span style="color: rgb(0, 0, 0);">LNG</span></p><p><span style="color: rgb(0, 0, 0);">LAT</span></p><p><span style="color: rgb(0, 0, 0);">COORD_PAIR</span></p><p><br></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1792477285672_Verify_the_view_2Rk9bJ4dZ.png)

##### 5. Create WKT points and lines

<p>The geographical coordinates are converted into Well-Known Text (WKT) point representations. Each point represents a specific location on the trail using longitude and latitude values. The WKT <code>POINT</code> format makes the geographical data suitable for visualization and spatial analysis.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1792477299460_Create_WKT_points_and_lines_BRx_1KSbR.png)

```sql
SELECT
    POINT_ID,
    COORD_PAIR,
    'POINT(' || COORD_PAIR || ')' AS TRAIL_POINT
FROM MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.CHERRY_CREEK_TRAIL
ORDER BY POINT_ID
LIMIT 100;

```

<p><span style="color: rgb(0, 0, 0);">A result should look like:</span></p><p><span style="color: rgb(0, 0, 0);">POINT(-105.00836000 39.75430990)</span></p>

##### 6. Create a 10-point LINESTRING

```sql
SELECT
    'LINESTRING(' ||
    LISTAGG(COORD_PAIR, ',')
        WITHIN GROUP (ORDER BY POINT_ID)
    || ')' AS MY_LINESTRING
FROM MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.CHERRY_CREEK_TRAIL
WHERE POINT_ID <= 10
GROUP BY TRAIL_NAME;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792477323074_Create_a_10-point_LINESTRING_F7nU6tZQaM.png)

<p>The first ten trail coordinates are combined to form a WKT <code>LINESTRING</code>. The <code>LISTAGG()</code> function is used to join coordinate pairs in the order of their point IDs. This creates a connected geographical path that can be visualized using the WKT Playground.</p><p></p><p><span style="color: rgb(0, 0, 0);">Copy the result into WKT Playground.</span></p><p><span style="color: rgb(0, 0, 0);">Go to WKT Playground at: </span><a target="_blank" rel="noopener noreferrer nofollow" href="http://clydedacruz.github.io/openstreetmap-wkt-playground/">clydedacruz.github.io/openstreetmap-wkt-playground/</a><br></p>

##### 7. Create the longer trail

```sql
SELECT
    'LINESTRING(' ||
    LISTAGG(COORD_PAIR, ',')
        WITHIN GROUP (ORDER BY POINT_ID)
    || ')' AS MY_LINESTRING
FROM MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.CHERRY_CREEK_TRAIL
WHERE POINT_ID <= 2450
GROUP BY TRAIL_NAME;

```

<p><span style="color: rgb(0, 0, 0);">The </span><span style="color: rgb(24, 128, 56);">2450</span><span style="color: rgb(0, 0, 0);"> restriction is for WKT Playground. It is not a Snowflake processing limit.</span></p><p></p><p></p><p>A longer geographical trail is generated by combining up to 2450 coordinate points into a single WKT <code>LINESTRING</code>. This provides a more detailed representation of the trail route. The generated LINESTRING can be used for geographical visualization.</p>

##### 8. Extract the nested GeoJSON fields

```sql
SELECT
    $1:features[0]:properties:Name::STRING
        AS FEATURE_NAME,

    $1:features[0]:geometry:coordinates::STRING
        AS FEATURE_COORDINATES,

    $1:features[0]:geometry::STRING
        AS GEOMETRY,

    $1:features[0]:properties::STRING
        AS FEATURE_PROPERTIES,

    $1:crs:properties:name::STRING
        AS SPECS,

    $1 AS WHOLE_OBJECT

FROM @MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.TRAILS_GEOJSON
(
    FILE_FORMAT =>
        MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.FF_JSON
);

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792477397761_Extract_the_nested_GeoJSON_fields_gKFnbN7M-.png)

<p>The GeoJSON file is accessed using Snowflake SQL to extract nested geographical information. Fields such as feature name, coordinates, geometry, feature properties, and coordinate reference system details are retrieved. This step demonstrates how semi-structured JSON data can be processed and transformed into readable information.</p>

##### 9. Create the DENVER_AREA_TRAILS view

```sql
CREATE OR REPLACE VIEW
MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.DENVER_AREA_TRAILS AS
SELECT
    $1:features[0]:properties:Name::STRING
        AS FEATURE_NAME,

    $1:features[0]:geometry:coordinates::STRING
        AS FEATURE_COORDINATES,

    $1:features[0]:geometry::STRING
        AS GEOMETRY,

    $1:features[0]:properties::STRING
        AS FEATURE_PROPERTIES,

    $1:crs:properties:name::STRING
        AS SPECS,

    $1 AS WHOLE_OBJECT

FROM @MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.TRAILS_GEOJSON
(
    FILE_FORMAT =>
        MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.FF_JSON
);

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792477415488_Create_the_DENVER_AREA_TRAILS_view_NeZFgeV1p.png)

<p>A view named <code>DENVER_AREA_TRAILS</code> is created using the extracted GeoJSON fields. It organizes the geographical features, coordinates, properties, and related metadata into a structured format. This makes it easier to access and analyse geographical trail information using SQL queries.</p>

##### 10. Verify the DENVER_AREA_TRAILS View

<p>The <code>DENVER_AREA_TRAILS</code> view is verified by executing a SELECT query. The output is examined to confirm the presence of the required fields, including feature name, coordinates, geometry, properties, specifications, and the complete GeoJSON object.</p><p></p><p><span style="color: rgb(0, 0, 0);">Expected columns:</span></p><p><span style="color: rgb(0, 0, 0);">FEATURE_NAME</span></p><p><span style="color: rgb(0, 0, 0);">FEATURE_COORDINATES</span></p><p><span style="color: rgb(0, 0, 0);">GEOMETRY</span></p><p><span style="color: rgb(0, 0, 0);">FEATURE_PROPERTIES</span></p><p><span style="color: rgb(0, 0, 0);">SPECS</span></p><p><span style="color: rgb(0, 0, 0);">WHOLE_OBJECT</span></p><p><br></p>

```sql
SELECT *
FROM MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.DENVER_AREA_TRAILS;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792477426043_10.Verify_the_view_Y0ZZtZbLZ.png)

#### Expected output

<p>The DORA grading query is executed to verify whether the two required views, <code>CHERRY_CREEK_TRAIL</code> and <code>DENVER_AREA_TRAILS</code>, have been created successfully. The query compares the actual number of views with the expected count of two. When both views are available, the grading result displays <code>PASSED = TRUE</code>, indicating successful completion of the experiment.</p><p></p><p>The semi-structured Parquet and GeoJSON data was processed using Snowflake SQL queries. Geographical coordinates were extracted, WKT point and line representations were generated, and the two required database views were defined.</p><p></p><p>The expected grading result is:</p><p>This result indicates successful verification of both views when the grading query is executed.</p><p></p><p><span style="color: rgb(0, 0, 0);"><strong>Run DORA </strong></span><span style="color: rgb(24, 128, 56);"><strong>DLKW06</strong></span></p><p><span style="color: rgb(0, 0, 0);">Expected:</span></p><p><span style="color: rgb(0, 0, 0);">Actual &nbsp; = 2</span></p><p><span style="color: rgb(0, 0, 0);">Expected = 2</span></p><p><span style="color: rgb(0, 0, 0);">Passed &nbsp; = TRUE</span></p><p><br></p>

```text
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from
(
SELECT
'DLKW06' as step
 ,( select count(*) as tally
      from mels_smoothie_challenge_db.information_schema.views 
      where table_name in ('CHERRY_CREEK_TRAIL','DENVER_AREA_TRAILS')) as actual
 ,2 as expected
 ,'Mel\'s views on the geospatial data from Camila' as description
 );
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1792477451791_Dora_06_zpdQctukV.png)

### Module: Geospatial Functions & Boundaries

#### Explanation

<p>Geospatial data represents geographical locations, shapes, and boundaries using latitude and longitude coordinates. Snowflake provides geospatial functions to process and analyse geographical information stored in databases. These functions help calculate trail lengths, determine geographical boundaries, and generate spatial representations. In this experiment, geospatial functions are applied to trail data to calculate distances, create views, combine trail information, and generate bounding box polygons using SQL queries.</p>

#### Overview

<p>The geospatial trail data was processed using Snowflake SQL functions to calculate trail lengths, determine geographical boundaries, create database views, and generate bounding box polygons. The experiment can be verified using the <code>DLKW07</code> validation query.</p>

#### Flow

```json
[
  {
    "id": "c1a5cca699",
    "label": "Prerequisites",
    "type": "start"
  },
  {
    "id": "332e73c1a5",
    "label": "Verify Existing Objects",
    "type": "process"
  },
  {
    "id": "a07a3fee74",
    "label": "Snowflake Geospatial Functions",
    "type": "process"
  },
  {
    "id": "ba5da9479e",
    "label": "Calculate Trail Length",
    "type": "process"
  },
  {
    "id": "ffa88e7757",
    "label": "Update DENVER_AREA_TRAILS View",
    "type": "process"
  },
  {
    "id": "a01e3e0bce",
    "label": "Create DENVER_AREA_TRAILS_2",
    "type": "process"
  },
  {
    "id": "b333a06503",
    "label": "Combine All Trails",
    "type": "process"
  },
  {
    "id": "5af007f3ca",
    "label": "Calculate Trail Boundaries",
    "type": "process"
  },
  {
    "id": "d75b43bbfb",
    "label": "Create TRAILS_AND_BOUNDARIES View",
    "type": "process"
  },
  {
    "id": "ba7698a609",
    "label": "Generate Bounding Box Polygon",
    "type": "process"
  },
  {
    "id": "3ce8c2a79a",
    "label": "Final Verification",
    "type": "process"
  }
]
```

#### Procedure

##### 1. Prerequisites

```sql
USE ROLE SYSADMIN;
 USE DATABASE MELS_SMOOTHIE_CHALLENGE_DB;
 USE SCHEMA TRAILS;

```

<p>The Snowflake environment is initialized by selecting the required role, database, and schema. The <code>SYSADMIN</code> role is used to access database objects, while <code>MELS_SMOOTHIE_CHALLENGE_DB</code> and the <code>TRAILS</code> schema provide the environment for executing geospatial queries.</p>

##### 2. Verify Existing Objects

<p><span style="color: rgb(0, 0, 0);">Confirm the required stages, file formats, and views exist before proceeding.</span></p><p>The existing database objects are verified using SQL commands. Stages, file formats, and views are checked to ensure that the required data sources and database structures are available before performing geospatial operations.</p>

```sql
SHOW STAGES;
 SHOW FILE FORMATS;
 SHOW VIEWS;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792483243637_Verify_Existing_Objects_vCcz-9dU_.png)

##### 3. Snowflake Geospatial Functions

<p><span style="color: rgb(0, 0, 0);">Functions used in this lab:</span></p><table style="width: 589px;"><colgroup><col style="width: 295px;"><col style="width: 294px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="295"><p><span style="color: rgb(0, 0, 0);">Function</span></p></td><td colspan="1" rowspan="1" colwidth="294"><p><span style="color: rgb(0, 0, 0);">Purpose</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="295"><p><span style="color: rgb(0, 0, 0);">TO_GEOGRAPHY()</span></p></td><td colspan="1" rowspan="1" colwidth="294"><p><span style="color: rgb(0, 0, 0);">Convert WKT/GeoJSON text into GEOGRAPHY.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="295"><p><span style="color: rgb(0, 0, 0);">ST_LENGTH()</span></p></td><td colspan="1" rowspan="1" colwidth="294"><p><span style="color: rgb(0, 0, 0);">Return the length of a LINESTRING in meters.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="295"><p><span style="color: rgb(0, 0, 0);">ST_XMIN()</span></p></td><td colspan="1" rowspan="1" colwidth="294"><p><span style="color: rgb(0, 0, 0);">Western-most longitude.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="295"><p><span style="color: rgb(0, 0, 0);">ST_XMAX()</span></p></td><td colspan="1" rowspan="1" colwidth="294"><p><span style="color: rgb(0, 0, 0);">Eastern-most longitude.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="295"><p><span style="color: rgb(0, 0, 0);">ST_YMIN()</span></p></td><td colspan="1" rowspan="1" colwidth="294"><p><span style="color: rgb(0, 0, 0);">Southern-most latitude.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="295"><p><span style="color: rgb(0, 0, 0);">ST_YMAX()</span></p></td><td colspan="1" rowspan="1" colwidth="294"><p><span style="color: rgb(0, 0, 0);">Northern-most latitude.</span></p></td></tr></tbody></table><p>Snowflake provides built-in functions for processing geographical data. The <code>TO_GEOGRAPHY()</code> function converts geographical representations into GEOGRAPHY objects, while <code>ST_LENGTH()</code> calculates the length of geographical lines in meters. Functions such as <code>ST_XMIN()</code>, <code>ST_XMAX()</code>, <code>ST_YMIN()</code>, and <code>ST_YMAX()</code> are used to determine the minimum and maximum longitude and latitude values of geographical objects.</p>

##### 4. Calculate Trail Length

```sql
SELECT
 'LINESTRING('||
 LISTAGG(COORD_PAIR, ',')
 WITHIN GROUP (ORDER BY POINT_ID)
 ||')' AS MY_LINESTRING,
 ST_LENGTH(TO_GEOGRAPHY(MY_LINESTRING)) AS LENGTH_OF_TRAIL
 FROM CHERRY_CREEK_TRAIL
 GROUP BY TRAIL_NAME;

```

<p><span style="color: rgb(0, 0, 0);">Expected Result: One row per trail with the calculated trail length in meters.</span></p><p>The trail coordinates are combined into a LINESTRING using the <code>LISTAGG()</code> function. The generated LINESTRING is converted into a geographical object using <code>TO_GEOGRAPHY()</code>. The <code>ST_LENGTH()</code> function calculates the total distance of each trail in meters, providing accurate geographical measurements.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1792483949715_Calculate_Trail_Length_-39HRTm7L.png)

##### 5. Update DENVER_AREA_TRAILS View

<p><span style="color: rgb(0, 0, 0);">Retrieve the existing view definition and recreate it with a new TRAIL_LENGTH column.</span></p><p>The existing <code>DENVER_AREA_TRAILS</code> view is updated to include a new column named <code>TRAIL_LENGTH</code>. The geographical coordinates extracted from GeoJSON data are converted into GEOGRAPHY objects, and their lengths are calculated using the <code>ST_LENGTH()</code> function. This allows the view to display trail details along with their geographical lengths.</p>

```sql
USE ROLE SYSADMIN;
USE DATABASE MELS_SMOOTHIE_CHALLENGE_DB;
USE SCHEMA TRAILS;
CREATE OR REPLACE VIEW MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.DENVER_AREA_TRAILS AS
SELECT
    $1:features[0]:properties:Name::STRING AS FEATURE_NAME,
    $1:features[0]:geometry:coordinates::STRING AS FEATURE_COORDINATES,
    $1:features[0]:geometry::STRING AS GEOMETRY,
    ST_LENGTH(
        TO_GEOGRAPHY(
        	$1:features[0]:geometry
        )
    ) AS TRAIL_LENGTH,
    $1:features[0]:properties::STRING AS FEATURE_PROPERTIES,
    $1:crs:properties:name::STRING AS SPECS,
    $1 AS WHOLE_OBJECT
FROM @MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.TRAILS_GEOJSON
(
    FILE_FORMAT => MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.FF_JSON
);

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792483972403_Update_DENVER_AREA_TRAILS_View_pyQNzgDNk.png)

##### 6. Create DENVER_AREA_TRAILS_2

```sql
SELECT GET_DDL('VIEW','DENVER_AREA_TRAILS');

CREATE OR REPLACE VIEW DENVER_AREA_TRAILS_2 AS
 SELECT
 TRAIL_NAME AS FEATURE_NAME,
 '{"coordinates":['||
 LISTAGG('['||LNG||','||LAT||']',',')
 WITHIN GROUP (ORDER BY POINT_ID)
 ||'],"type":"LineString"}' AS GEOMETRY,
 ST_LENGTH(TO_GEOGRAPHY(GEOMETRY)) AS TRAIL_LENGTH
 FROM CHERRY_CREEK_TRAIL
 GROUP BY TRAIL_NAME;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792483993523_Create_DENVER_AREA_TRAILS_2_bwmLq0vum.png)

<p>A new view named <code>DENVER_AREA_TRAILS_2</code> is created using the <code>CHERRY_CREEK_TRAIL</code> data. The coordinate points are combined to generate GeoJSON LINESTRING geometries. The length of each trail is calculated and stored along with the trail name and geographical geometry.</p>

##### 7. Combine All Trails

```sql
SELECT FEATURE_NAME, GEOMETRY, TRAIL_LENGTH
 FROM DENVER_AREA_TRAILS
 UNION ALL
 SELECT FEATURE_NAME, GEOMETRY, TRAIL_LENGTH
 FROM DENVER_AREA_TRAILS_2;

```

<p>The trail information from <code>DENVER_AREA_TRAILS</code> and <code>DENVER_AREA_TRAILS_2</code> is combined using the <code>UNION ALL</code> operator. This operation merges the records from both views into a single result containing trail names, geographical geometries, and trail lengths without removing duplicate records.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1792484015011_Combine_All_Trails_KThwL0xlQ.png)

##### 8. Calculate Trail Boundaries

```sql
SELECT FEATURE_NAME,
 TO_GEOGRAPHY(GEOMETRY) AS MY_LINESTRING,
 ST_XMIN(MY_LINESTRING) AS MIN_EASTWEST,
 ST_XMAX(MY_LINESTRING) AS MAX_EASTWEST,
 ST_YMIN(MY_LINESTRING) AS MIN_NORTHSOUTH,
 ST_YMAX(MY_LINESTRING) AS MAX_NORTHSOUTH,
 TRAIL_LENGTH
 FROM DENVER_AREA_TRAILS
 UNION ALL
 SELECT FEATURE_NAME,
 TO_GEOGRAPHY(GEOMETRY),
 ST_XMIN(TO_GEOGRAPHY(GEOMETRY)),
 ST_XMAX(TO_GEOGRAPHY(GEOMETRY)),
 ST_YMIN(TO_GEOGRAPHY(GEOMETRY)),
 ST_YMAX(TO_GEOGRAPHY(GEOMETRY)),
 TRAIL_LENGTH
 FROM DENVER_AREA_TRAILS_2;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792484060381_Calculate_Trail_Boundaries_IKEKMdwVB.png)

<table style="width: 589px;"><colgroup><col style="width: 296px;"><col style="width: 293px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="296"><p><span style="color: rgb(0, 0, 0);">Column</span></p></td><td colspan="1" rowspan="1" colwidth="293"><p><span style="color: rgb(0, 0, 0);">Description</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="296"><p><span style="color: rgb(0, 0, 0);">FEATURE_NAME</span></p></td><td colspan="1" rowspan="1" colwidth="293"><p><span style="color: rgb(0, 0, 0);">Trail name</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="296"><p><span style="color: rgb(0, 0, 0);">MY_LINESTRING</span></p></td><td colspan="1" rowspan="1" colwidth="293"><p><span style="color: rgb(0, 0, 0);">GEOGRAPHY object</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="296"><p><span style="color: rgb(0, 0, 0);">MIN_EASTWEST</span></p></td><td colspan="1" rowspan="1" colwidth="293"><p><span style="color: rgb(0, 0, 0);">Minimum longitude</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="296"><p><span style="color: rgb(0, 0, 0);">MAX_EASTWEST</span></p></td><td colspan="1" rowspan="1" colwidth="293"><p><span style="color: rgb(0, 0, 0);">Maximum longitude</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="296"><p><span style="color: rgb(0, 0, 0);">MIN_NORTHSOUTH</span></p></td><td colspan="1" rowspan="1" colwidth="293"><p><span style="color: rgb(0, 0, 0);">Minimum latitude</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="296"><p><span style="color: rgb(0, 0, 0);">MAX_NORTHSOUTH</span></p></td><td colspan="1" rowspan="1" colwidth="293"><p><span style="color: rgb(0, 0, 0);">Maximum latitude</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="296"><p><span style="color: rgb(0, 0, 0);">TRAIL_LENGTH</span></p></td><td colspan="1" rowspan="1" colwidth="293"><p><span style="color: rgb(0, 0, 0);">Length in meters</span></p></td></tr></tbody></table><p>The geographical boundaries of each trail are calculated using Snowflake spatial functions. The <code>ST_XMIN()</code> and <code>ST_XMAX()</code> functions determine the westernmost and easternmost longitude values, while <code>ST_YMIN()</code> and <code>ST_YMAX()</code> determine the southernmost and northernmost latitude values. These values identify the geographical extent of each trail.</p>

##### 9. Create TRAILS_AND_BOUNDARIES View

```sql
CREATE OR REPLACE VIEW TRAILS_AND_BOUNDARIES AS
 SELECT FEATURE_NAME,
 TO_GEOGRAPHY(GEOMETRY) AS MY_LINESTRING,
 ST_XMIN(MY_LINESTRING) AS MIN_EASTWEST,
 ST_XMAX(MY_LINESTRING) AS MAX_EASTWEST,
 ST_YMIN(MY_LINESTRING) AS MIN_NORTHSOUTH,
 ST_YMAX(MY_LINESTRING) AS MAX_NORTHSOUTH,
 TRAIL_LENGTH
 FROM DENVER_AREA_TRAILS
 UNION ALL
 SELECT FEATURE_NAME,
 TO_GEOGRAPHY(GEOMETRY),
 ST_XMIN(TO_GEOGRAPHY(GEOMETRY)),
 ST_XMAX(TO_GEOGRAPHY(GEOMETRY)),
 ST_YMIN(TO_GEOGRAPHY(GEOMETRY)),
 ST_YMAX(TO_GEOGRAPHY(GEOMETRY)),
 TRAIL_LENGTH
 FROM DENVER_AREA_TRAILS_2;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792484083599_Create_TRAILS_AND_BOUNDARIES_View_erduu2Tzh.png)

<p>A new view named <code>TRAILS_AND_BOUNDARIES</code> is created to store the combined trail information and calculated geographical boundaries. The view contains trail names, geographical objects, minimum and maximum longitude values, minimum and maximum latitude values, and trail lengths for further spatial analysis.</p>

##### 10. Generate Bounding Box Polygon

```sql
SELECT
 'POLYGON(('||
 MIN(MIN_EASTWEST)||' '||MAX(MAX_NORTHSOUTH)||','||
 MAX(MAX_EASTWEST)||' '||MAX(MAX_NORTHSOUTH)||','||
 MAX(MAX_EASTWEST)||' '||MIN(MIN_NORTHSOUTH)||','||
 MIN(MIN_EASTWEST)||' '||MIN(MIN_NORTHSOUTH)||'))'
 AS MY_POLYGON
 FROM TRAILS_AND_BOUNDARIES;

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792484103311_Generate_Bounding_Box_Polygon_fTgCVDRTb.png)

<p>A bounding box polygon is generated using the minimum and maximum geographical coordinate values from the <code>TRAILS_AND_BOUNDARIES</code> view. The <code>POLYGON</code> format is used to represent a rectangular geographical area that covers the trail locations. This helps identify the overall geographical extent of the trails.</p>

##### 11. Verification

```sql
SELECT *
 FROM TRAILS_AND_BOUNDARIES
 ORDER BY FEATURE_NAME;

```

<p>The <code>TRAILS_AND_BOUNDARIES</code> view is verified using an SQL SELECT query. The retrieved records are arranged according to feature names to confirm that the geographical boundaries and trail lengths are available in the created view.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1792484125494_Verification_pIMmscib4.png)

#### Expected output

<p><span style="color: rgb(0, 0, 0);"><strong>DLKW07 Validation</strong></span></p><p>The final output is validated using the DORA <code>DLKW07</code> grading query provided on page 7 of the PDF. The query retrieves the maximum northern boundary value from the <code>TRAILS_AND_BOUNDARIES</code> view and rounds it to the nearest integer. This result is compared with the expected value of 40 to verify successful completion of the experiment.</p><p>Thus, the geospatial trail data was processed using Snowflake SQL functions to calculate trail lengths, determine geographical boundaries, create database views, and generate bounding box polygons. The experiment can be verified using the <code>DLKW07</code> validation query.</p>

```sql
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from
(
 SELECT
  'DLKW07' as step
   ,( select round(max(max_northsouth))
      from MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.TRAILS_AND_BOUNDARIES)
      as actual
 ,40 as expected
 ,'Trails Northern Extent' as description
 );
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1792484145487_dora_8UIUZG3AW.png)

### Module: OpenStreetMap & Distance Analysis

#### Explanation

<p>OpenStreetMap is a geographical database that provides information about locations, roads, businesses, and other geographical features. Snowflake supports geospatial data analysis using built-in functions and user-defined functions (UDFs). These functions help calculate distances between geographical locations and analyse nearby businesses. In this experiment, OpenStreetMap Denver data is accessed through Snowflake Marketplace to perform distance calculations, create custom functions, identify nearby competitors, and analyse bicycle shop locations.</p>

#### Overview

<p> </p>

#### Flow

```json
[
  {
    "id": "df71b9e225",
    "label": "Access OpenStreetMap Denver Data",
    "type": "process"
  },
  {
    "id": "591c3db964",
    "label": "Work with GEOGRAPHY and Variables",
    "type": "process"
  },
  {
    "id": "f97442b3fc",
    "label": "Create the Distance UDFs",
    "type": "process"
  },
  {
    "id": "5ae8831c43",
    "label": "Create a UDF Accepting a GEOGRAPHY Object",
    "type": "process"
  },
  {
    "id": "6b39f1fa98",
    "label": "Build the Competition View",
    "type": "process"
  },
  {
    "id": "cdebdd39c0",
    "label": "Create the Bike-Shop View",
    "type": "process"
  },
  {
    "id": "c39c86f177",
    "label": "Validate Before Grading",
    "type": "process"
  },
  {
    "id": "a2d7b0763d",
    "label": "New step",
    "type": "process"
  }
]
```

#### Procedure

##### 1. Access OpenStreetMap Denver Data

<p>The OpenStreetMap Denver dataset is accessed through Snowflake Marketplace using the <code>ACCOUNTADMIN</code> role. The Sonra OpenStreetMap Denver listing is selected and added as a database named <code>OPENSTREETMAP_DENVER</code>. Access is granted to the <code>SYSADMIN</code> role so that the geographical data can be queried and analysed.</p><p><span style="color: rgb(0, 0, 0);">1. In Snowsight, change the active role to ACCOUNTADMIN.</span></p><p><span style="color: rgb(0, 0, 0);">2. Open Marketplace from the left navigation.</span></p><p><span style="color: rgb(0, 0, 0);">3. Search for Denver and select Sonra — OpenStreetMap Denver.</span></p><p><span style="color: rgb(0, 0, 0);">4. Click Get, Get for Free, or the equivalent access button shown in your interface.</span></p><p><span style="color: rgb(0, 0, 0);">5. Set the database name to OPENSTREETMAP_DENVER.</span></p><p><span style="color: rgb(0, 0, 0);">6. Grant access to SYSADMIN, then confirm Get.</span></p><p><span style="color: rgb(0, 0, 0);">7. When the listing is ready, click Query Data.</span></p><table style="width: 590px;"><colgroup><col style="width: 590px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="590" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Open Data » Databases and confirm that OPENSTREETMAP_DENVER is visible. Expand schema DENVER and inspect its views.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="590" style="background-color: rgb(234, 243, 245);"><p><span style="color: rgb(23, 54, 93);"><strong>LIVE DATA&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The number of rows and views can change because the provider refreshes the OpenStreetMap dataset. Do not treat old row counts as fixed.</span></p></td></tr></tbody></table><p></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1792496413846_Access_OpenStreetMap_Denver_Data_6A9-LMz9t.png)

![](https://ik.imagekit.io/atominc/labdocs/steps/1792496430175_Denver_Data_-_databasedbget_86XuRe1Mhd.png)

![](https://ik.imagekit.io/atominc/labdocs/steps/1792496442391_denverdata-name_YykKrPQbP.png)

##### 2. Work with GEOGRAPHY and Variables

```sql
-- Melanie's Café
 SET mc_lng = '-104.97300245114094';
 SET mc_lat = '39.76471253574085';

 -- Confluence Park
 SET loc_lng = '-105.00840763333615';
 SET loc_lat = '39.754141917497826';


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792496564092_OpenStreetMap___Distance_Analysis_Obunh_Gui.png)

```sql
SELECT ST_MAKEPOINT($mc_lng, $mc_lat) AS melanies_cafe_point;
 SELECT ST_MAKEPOINT($loc_lng, $loc_lat) AS confluence_park_point;

 SELECT ST_DISTANCE(
 	ST_MAKEPOINT($mc_lng, $mc_lat),
 	ST_MAKEPOINT($loc_lng, $loc_lat)
 ) AS mc_to_cp;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792496573067_openstreet-map_distance-analysis-2_xDjytQ0Lk.png)

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The final query returns one numeric value.<br>Expected: Distance is returned in metres because the inputs are GEOGRAPHY points.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(244, 177, 131);"><p><span style="color: rgb(23, 54, 93);"><strong>COORDINATE ORDER&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">ST_MAKEPOINT expects longitude first and latitude second: ST_MAKEPOINT(lng, lat).</span></p></td></tr></tbody></table><p></p>

##### 3. Create the Distance UDFs

```sql
 CREATE OR REPLACE FUNCTION distance_to_mc(
 	loc_lng NUMBER(38,32),
 	loc_lat NUMBER(38,32)
 )
 RETURNS FLOAT
 AS
 $$
 	ST_DISTANCE(
         ST_MAKEPOINT('-104.97300245114094', '39.76471253574085'),
     	ST_MAKEPOINT(loc_lng, loc_lat)
 	)
 $$;
```

```sql
SET tc_lng = '-105.00532059763648';
 SET tc_lat = '39.74548137398218';

 SELECT distance_to_mc($tc_lng, $tc_lat) AS tivoli_distance_m;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792496590136_Create_the_Distance_UDFs_X2UesuZgp.png)

##### 4. UDF 2 — accept a GEOGRAPHY object

```sql
CREATE OR REPLACE FUNCTION distance_to_mc(lng_and_lat GEOGRAPHY)
 RETURNS FLOAT
 AS
 $$
 	ST_DISTANCE(
         ST_MAKEPOINT('-104.97300245114094', '39.76471253574085'),
     	lng_and_lat
 	)
 $$;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792496601941_UDF_2___accept_a_GEOGRAPHY_object_1BdQjM1Nu.png)

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(234, 243, 245);"><p><span style="color: rgb(23, 54, 93);"><strong>WHY TWO FUNCTIONS?&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">This is function overloading. Snowflake selects the correct DISTANCE_TO_MC implementation from the number and data type of the arguments.</span></p></td></tr></tbody></table><h3><span style="color: rgb(0, 0, 0);"><strong>Verify both signatures</strong></span></h3><table style="width: 590px;"><colgroup><col style="width: 586px;"><col style="width: 25px;"></colgroup><tbody><tr><td colspan="2" rowspan="1" colwidth="586,4" style="background-color: rgb(242, 244, 247);"><p><span style="color: rgb(0, 0, 0);">SHOW USER FUNCTIONS LIKE 'DISTANCE_TO_MC'<br>IN SCHEMA MELS_SMOOTHIE_CHALLENGE_DB.LOCATIONS;</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The result contains two signatures.<br>Expected: DISTANCE_TO_MC(NUMBER, NUMBER) and DISTANCE_TO_MC(GEOGRAPHY).</span></p></td><td colspan="1" rowspan="1" colwidth="4"><p><span style="color: rgb(0, 0, 0);">&nbsp;</span></p></td></tr></tbody></table><p></p>

##### 5. Build the Competition View

```sql
CREATE OR REPLACE VIEW competition AS
 SELECT *
 FROM OPENSTREETMAP_DENVER.DENVER.V_OSM_DEN_AMENITY_SUSTENANCE
 WHERE (
     	amenity IN ('fast_food', 'cafe', 'restaurant', 'juice_bar')
     	AND (
         	name ILIKE '%jamba%'
         	OR name ILIKE '%juice%'
         	OR name ILIKE '%superfruit%'
     	)
   	)
    OR cuisine ILIKE '%smoothie%'
    OR cuisine ILIKE '%juice%';
```

```sql
SELECT
 	name,
 	cuisine,
 	distance_to_mc(coordinates) AS distance_to_melanies,
 	coordinates
 FROM competition
 ORDER BY distance_to_melanies;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792496622264_BUILD-THE-COMPETITION-VIEW_98_-vDRRE.png)

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The query returns nearby juice/smoothie businesses ordered from closest to farthest. The row count may differ from the course screenshot because the share is live.</span></p></td></tr></tbody></table><p></p>

##### 6. Create the Bike-Shop View

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(244, 177, 131);"><p><span style="color: rgb(23, 54, 93);"><strong>DORA TARGET&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The grader reads this exact object: MELS_SMOOTHIE_CHALLENGE_DB.LOCATIONS.DENVER_BIKE_SHOPS. Create it in the correct database and schema.</span></p></td></tr></tbody></table><p></p>

```sql
 CREATE OR REPLACE VIEW denver_bike_shops AS
 SELECT
 	name,
 	distance_to_mc(coordinates) AS distance_to_melanies,
 	coordinates
 FROM OPENSTREETMAP_DENVER.DENVER.V_OSM_DEN_SHOP_OUTDOORS_AND_SPORT_VEHICLES
 WHERE shop = 'bicycle';
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792496751183_Create_the_Bike-Shop_View_dFwEStFvh.png)

##### 7. Validate before grading

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The view returns bicycle shops and includes NAME, DISTANCE_TO_MELANIES, and COORDINATES. Historically the course showed about 33 rows, but live data can vary.</span></p></td></tr></tbody></table><p></p>

```sql
SELECT COUNT(*) AS bike_shop_count
 FROM denver_bike_shops;

 SELECT name, distance_to_melanies, coordinates
 FROM denver_bike_shops
 ORDER BY distance_to_melanies;

 SELECT name, distance_to_melanies
 FROM denver_bike_shops
 WHERE name ILIKE '%Mojo%';


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792496766522_VERIFICATION_Nx79zpkWo.png)

#### Expected output

<p><span style="color: rgb(0, 0, 0);"><strong>Run the DORA Check</strong></span></p><table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The GRADER result reports a pass for DLKW08.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(252, 228, 214);"><p><span style="color: rgb(23, 54, 93);"><strong>DO NOT MODIFY&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Keep the grader’s step code, expected value, object path, and description unchanged. Fix the underlying view if the check fails.</span></p></td></tr></tbody></table><p></p>

```sql
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from
(
  SELECT
  'DLKW08' as step
  ,( select truncate(distance_to_melanies)
      from mels_smoothie_challenge_db.locations.denver_bike_shops
      where name like '%Mojo%') as actual
  ,14084 as expected
  ,'Bike Shop View Distance Calc works' as description
 );
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1792496866751_dora_igqdg-R7I.png)

### Module: External Tables & Materialized Views

#### Explanation

<p>External tables in Snowflake allow users to access and query data stored outside the database, such as files in Amazon S3, without loading them directly into Snowflake tables. Materialized views improve query performance by storing precomputed query results. In this experiment, an external Amazon S3 stage is created to access Parquet trail data, an external table is used to retrieve the data, and a secure materialized view is created to store trail information and geographical distance calculations.</p>

#### Overview

<p> </p>

#### Flow

```json
[
  {
    "id": "4a5061a366",
    "label": "Set the Worksheet Context",
    "type": "start"
  },
  {
    "id": "9abb9031b8",
    "label": "Create the External S3 Stage",
    "type": "process"
  },
  {
    "id": "d2bcbe32bc",
    "label": "reate the External Table",
    "type": "process"
  },
  {
    "id": "3767036ffa",
    "label": "alidate the Table",
    "type": "process"
  },
  {
    "id": "f2ae534625",
    "label": "Create the Secure Materialized View",
    "type": "process"
  },
  {
    "id": "fbd40cf99c",
    "label": "Validate the View",
    "type": "process"
  },
  {
    "id": "c12cd7f9f6",
    "label": "DORA CHECK",
    "type": "io"
  }
]
```

#### Procedure

##### 1. Set the Worksheet Context

```sql
USE DATABASE MELS_SMOOTHIE_CHALLENGE_DB;
USE SCHEMA TRAILS;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792648397764_Set_the_Worksheet_Context_IKEUxhMKn.png)

##### 2. Create the External S3 Stage

<p><span style="color: rgb(0, 0, 0);">1. &nbsp; &nbsp; &nbsp; Open Data » Databases » MELS_SMOOTHIE_CHALLENGE_DB » TRAILS.</span></p><p><span style="color: rgb(0, 0, 0);">2. &nbsp; &nbsp; &nbsp; Click Create » Stage » Amazon S3.</span></p><p><span style="color: rgb(0, 0, 0);">3. &nbsp; &nbsp; &nbsp; Enter Stage Name: EXTERNAL_AWS_DLKW</span></p><p><span style="color: rgb(0, 0, 0);">4. &nbsp; &nbsp; &nbsp; Confirm database/schema: MELS_SMOOTHIE_CHALLENGE_DB.TRAILS</span></p><p><span style="color: rgb(0, 0, 0);">5. &nbsp; &nbsp; &nbsp; Enter URL: s3://uni-dlkw</span></p><p><span style="color: rgb(0, 0, 0);">6. &nbsp; &nbsp; &nbsp; Leave Authentication disabled and click Create.</span></p>

<p>An external stage named <code>EXTERNAL_AWS_DLKW</code> is created to connect Snowflake with an Amazon S3 storage location. The stage is configured using the S3 URL <code>s3://uni-dlkw</code> without authentication, as specified in the lab. This allows Snowflake to access the externally stored Parquet files for further processing.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1792648410061_Create_the_External_S3_Stage_WVYu3GvhR.png)

##### 3. Create the External Table use account admin

```sql
CREATE OR REPLACE EXTERNAL TABLE t_cherry_creek_trail (
 	my_file_name VARCHAR(1000)
     	AS (METADATA$FILENAME::VARCHAR(1000))
 )
 LOCATION = @EXTERNAL_AWS_DLKW
 AUTO_REFRESH = TRUE
 FILE_FORMAT = (TYPE = PARQUET);
```

<p>An external table named <code>T_CHERRY_CREEK_TRAIL</code> is created using the external S3 stage. The table accesses Parquet data stored in Amazon S3 without directly loading the records into a regular Snowflake table. The <code>METADATA$FILENAME</code> field identifies the source file, while the <code>AUTO_REFRESH</code> property is enabled to support metadata updates.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1792648423302_Create_the_External_Table_use_account_admin_xiWyJJ1eq.png)

##### 4. Validate the table

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The first query shows MY_FILE_NAME and VALUE. Expand VALUE to see elevation, latitude, longitude, sequence_1, sequence_2, and trail_name.<br>Expected: The row count should be 3526 for the course file.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(234, 243, 245);"><p><span style="color: rgb(23, 54, 93);"><strong>PARQUET DATA&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Snowflake automatically supplies the VALUE column for semi-structured records in an external table. MY_FILE_NAME is a virtual metadata column.</span></p></td></tr></tbody></table><p></p>

<p>The external table is verified using SQL SELECT and COUNT queries. The records are examined to confirm that the file name and semi-structured data are accessible. The <code>VALUE</code> column contains trail information such as elevation, latitude, longitude, sequence numbers, and trail name. The expected number of records in the course file is 3526.</p>

```sql
SELECT *
 FROM t_cherry_creek_trail
 LIMIT 10;

 SELECT COUNT(*) AS trail_point_count
 FROM t_cherry_creek_trail;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792648439381_Validate_the_table_fR_Tbjvouc.png)

##### 5. Create the Secure Materialized View

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(234, 243, 245);"><p><span style="color: rgb(23, 54, 93);"><strong>WHY THIS WORKS&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">A materialized view cannot be created directly over a stage, but it can be created over an external table. The external table is the required layer in between.</span></p></td></tr></tbody></table><p></p><table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(244, 177, 131);"><p><span style="color: rgb(23, 54, 93);"><strong>LAT/LNG CORRECTION&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The source file labels are reversed. Therefore value:latitude becomes LNG and value:longitude becomes LAT before ST_MAKEPOINT(lng, lat) is called.</span></p></td></tr></tbody></table><p></p>

<p>A secure materialized view named <code>SMV_CHERRY_CREEK_TRAIL</code> is created using the external table. The view extracts trail information, geographical coordinates, and coordinate pairs from the Parquet data. The longitude and latitude values are mapped according to the source file, and the <code>DISTANCE_TO_MC</code> function is used to calculate the distance between each trail point and Melanie's Café. The materialized view stores precomputed results for efficient querying.</p>

```sql
CREATE OR REPLACE SECURE MATERIALIZED VIEW
     MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.SMV_CHERRY_CREEK_TRAIL (
     	POINT_ID,
     	TRAIL_NAME,
     	LNG,
     	LAT,
     	COORD_PAIR,
     	DISTANCE_TO_MELANIES
 	)
 AS
 SELECT
 	value:sequence_1 AS point_id,
 	value:trail_name::VARCHAR AS trail_name,
 	value:latitude::NUMBER(11,8) AS lng,
 	value:longitude::NUMBER(11,8) AS lat,
 	lng || ' ' || lat AS coord_pair,
     trails.distance_to_mc(ST_MAKEPOINT(lng, lat))
     	AS distance_to_melanies
 FROM t_cherry_creek_trail;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1792648706686_Create_the_Secure_Materialized_View_DMxP3ygau.png)

##### 6. Validate the view

```sql
SELECT *
 FROM smv_cherry_creek_trail
 ORDER BY point_id
 LIMIT 20;

 SELECT COUNT(*) AS materialized_row_count
 FROM smv_cherry_creek_trail;
```

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Confirm all six columns are populated.<br>Expected: MATERIALIZED_ROW_COUNT = 3526.</span></p></td></tr></tbody></table><p>The secure materialized view is verified by retrieving its records and checking the total row count. The output is examined to confirm that all six columns, including point ID, trail name, longitude, latitude, coordinate pair, and distance to Melanie's Café, are available. The expected materialized row count is 3526, indicating that the trail records have been included in the view.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1792648617981_validate-the-view_gWeMPjlOi.png)

#### Expected output

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The GRADER result reports a pass for DLKW09.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(252, 228, 214);"><p><span style="color: rgb(23, 54, 93);"><strong>DO NOT MODIFY&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Keep the step code, expected value, schema, object name, and description unchanged. Fix the underlying objects if the grader fails.</span></p></td></tr></tbody></table><p>The final output is validated using the DORA <code>DLKW09</code> grading query provided on page 5 of the PDF. The query checks the row count of the <code>SMV_CHERRY_CREEK_TRAIL</code> materialized view using Snowflake's <code>INFORMATION_SCHEMA.TABLES</code>. The actual row count is compared with the expected value of 3526 to verify successful creation of the secure materialized view.</p>

```sql
SELECT GRADER(step, (actual = expected), actual, expected, description)
    	AS graded_results
 FROM (
 	SELECT
     	'DLKW09' AS step,
     	(
         	SELECT row_count
         	FROM mels_smoothie_challenge_db.information_schema.tables
         	WHERE table_schema = 'TRAILS'
           	AND table_name = 'SMV_CHERRY_CREEK_TRAIL'
     	) AS actual,
     	3526 AS expected,
     	'Secure Materialized View Created' AS description
 );
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1792648492082_dora_YxgXhHSat.png)

### Module: Apache Iceberg & External Volumes

#### Explanation

<p>Apache Iceberg is an open table format designed for managing large datasets in data lakes. It supports efficient data storage, querying, and modification across different data processing platforms. Snowflake supports Apache Iceberg tables using external volumes, which allow data and metadata to be stored in external cloud storage such as Amazon S3. In this experiment, an external volume is configured, an Iceberg database and table are created, and trail data is transferred from an existing Snowflake materialized view. The experiment also demonstrates data validation and updating records in an Iceberg table.</p>

#### Overview

<p> </p>

#### Flow

```json
[
  {
    "id": "f81aedd31c",
    "label": "Confirm Account and Source Data",
    "type": "start"
  },
  {
    "id": "cc5e61746a",
    "label": "Create the External Volume",
    "type": "process"
  },
  {
    "id": "5ec0b91f91",
    "label": "Inspect the Generated Volume Details",
    "type": "process"
  },
  {
    "id": "0de8408a83",
    "label": "Authorize the Generated AWS User",
    "type": "process"
  },
  {
    "id": "4b3bcb72b3",
    "label": "Create the Iceberg Database",
    "type": "process"
  },
  {
    "id": "463bfdadb2",
    "label": "Generate a Unique Iceberg Table Name",
    "type": "process"
  },
  {
    "id": "655b0520ef",
    "label": "Create 100 Rows from the DLKW09 View",
    "type": "process"
  },
  {
    "id": "24554182e1",
    "label": "Validate the Table",
    "type": "process"
  },
  {
    "id": "221ce3b47f",
    "label": "Update the Iceberg Table",
    "type": "process"
  },
  {
    "id": "1b4808a06b",
    "label": "Output",
    "type": "io"
  }
]
```

#### Procedure

##### 1. Confirm Account and Source Data

```sql
USE ROLE ACCOUNTADMIN;

 SELECT CURRENT_ACCOUNT() AS account_locator,
    	CURRENT_REGION() AS account_region;

 SELECT COUNT(*) AS source_rows
 FROM MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.SMV_CHERRY_CREEK_TRAIL;
```

<p>The Snowflake environment is verified by selecting the <code>ACCOUNTADMIN</code> role and retrieving the account identifier and region information. The existing <code>SMV_CHERRY_CREEK_TRAIL</code> materialized view is checked to confirm the availability of source data. The expected source contains 3526 records, which are used for creating the Iceberg table.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796967721346_Confirm_Account_and_Source_Data_IE_-DXIum.png)

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Confirm the platform and source before continuing.<br>Expected: CURRENT_REGION indicates AWS US West/Oregon, and SOURCE_ROWS = 3526.</span></p></td></tr></tbody></table><p></p>

##### 2. Create the External Volume

```sql
USE ROLE ACCOUNTADMIN;

 CREATE OR REPLACE EXTERNAL VOLUME iceberg_external_volume
 STORAGE_LOCATIONS =
 (
 	(
     	NAME = 'iceberg-s3-us-west-2'
     	STORAGE_PROVIDER = 'S3'
     	STORAGE_BASE_URL = 's3://uni-dlkw-iceberg'
     	STORAGE_AWS_ROLE_ARN =
             'arn:aws:iam::321463406630:role/dlkw_iceberg_role'
     	STORAGE_AWS_EXTERNAL_ID = 'dlkw_iceberg_id'
 	)
 );
```

<p>An external volume named <code>ICEBERG_EXTERNAL_VOLUME</code> is created to connect Snowflake with Amazon S3 storage. The volume is configured using the S3 bucket location, AWS IAM role, and external ID. This external volume provides the storage configuration required for managing Apache Iceberg table data outside Snowflake's internal storage.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796967791842_Create_the_External_Volume_RKeqRLQ7A.png)

##### 3. Inspect the generated volume details

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">In the STORAGE_LOCATION_1 property value, locate and copy STORAGE_AWS_IAM_USER_ARN.<br>Expected: The value begins with arn:aws:iam:: and ends with a Snowflake-generated user name.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(244, 177, 131);"><p><span style="color: rgb(23, 54, 93);"><strong>COPY THE USER ARN&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Copy STORAGE_AWS_IAM_USER_ARN, not STORAGE_AWS_ROLE_ARN. The role ARN belongs to the course; the generated user ARN identifies your Snowflake account.</span></p></td></tr></tbody></table><p>The external volume configuration is examined using the <code>DESC EXTERNAL VOLUME</code> command. This displays storage properties and authentication information. The Snowflake-generated <code>STORAGE_AWS_IAM_USER_ARN</code> is identified and copied for configuring access permissions to the external S3 storage location.</p>

```sql
DESC EXTERNAL VOLUME iceberg_external_volume;
```

##### 4. Authorize the Generated AWS User

<p><span style="color: rgb(0, 0, 0);">1. &nbsp; &nbsp; &nbsp; Open the Snowflake University course-registration page and note your UNI_ID and Secret UUID.</span></p><p><span style="color: rgb(0, 0, 0);">2. &nbsp; &nbsp; &nbsp; Use Access YSA and sign in with those values.</span></p><p><span style="color: rgb(0, 0, 0);">3. &nbsp; &nbsp; &nbsp; Open the Badge Management / Trial Account information for Badge 4: DLKW.</span></p><p><span style="color: rgb(0, 0, 0);">4. &nbsp; &nbsp; &nbsp; Confirm your Account Identifier and Account Locator.</span></p><p><span style="color: rgb(0, 0, 0);">5. &nbsp; &nbsp; &nbsp; Paste the copied STORAGE_AWS_IAM_USER_ARN into Iceberg Volume User.</span></p><p><span style="color: rgb(0, 0, 0);">6. &nbsp; &nbsp; &nbsp; Click Update Trial Account Info.</span></p><p><span style="color: rgb(0, 0, 0);">7. &nbsp; &nbsp; &nbsp; Wait about 10 minutes before creating the Iceberg table. If the first attempt gives a permission error, wait 5 more minutes and retry.</span></p><table style="width: 590px;"><colgroup><col style="width: 590px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="590" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Return to the YSA form and confirm the Iceberg Volume User value was saved.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="590" style="background-color: rgb(244, 177, 131);"><p><span style="color: rgb(23, 54, 93);"><strong>TIME WINDOW&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The course notes that learner access may remain in the shared policy for about two days. If several days pass, reopen the app and save again to refresh your authorization window.</span></p></td></tr></tbody></table><p><br></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796968273214_Authorize_the_Generated_AWS_User_XeVj3mcVo.png)

##### 5. Create the Iceberg Database

<table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Inspect Data » Databases.<br>Expected: MY_ICEBERG_DB exists and uses ICEBERG_EXTERNAL_VOLUME as its default external volume.</span></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(234, 243, 245);"><p><span style="color: rgb(23, 54, 93);"><strong>CATALOG MODE&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">CATALOG = 'SNOWFLAKE' means Snowflake manages the Iceberg catalog while the table data and metadata are stored in the configured external volume.</span></p></td></tr></tbody></table><p>A database named <code>MY_ICEBERG_DB</code> is created using the Snowflake-managed Iceberg catalog. The database is configured with <code>CATALOG = 'SNOWFLAKE'</code> and the previously created external volume. This allows Snowflake to manage the Iceberg catalog while storing the table data and metadata in external cloud storage.</p>

```sql
USE ROLE ACCOUNTADMIN;


 CREATE DATABASE MY_ICEBERG_DB
 CATALOG = 'SNOWFLAKE'
 EXTERNAL_VOLUME = 'iceberg_external_volume';

 USE DATABASE MY_ICEBERG_DB;
 USE SCHEMA PUBLIC;
```

##### 6. Create and Populate the Iceberg Table (Generate a Unique Iceberg Table Name)

<p>A unique table name is generated using the current Snowflake account identifier. The prefix <code>CCT_</code> is combined with the account value and stored in the session variable <code>TABLE_NAME</code>. This naming method helps identify the Iceberg table and avoids conflicts with tables created by other users.</p>

```sql
SET table_name = 'CCT_' || CURRENT_ACCOUNT();

 SELECT $table_name AS iceberg_table_name;


```

##### 7. Create 100 rows from the DLKW09 view

```sql
CREATE ICEBERG TABLE IDENTIFIER($table_name) (
 	point_id NUMBER(10,0),
 	trail_name STRING,
 	coord_pair STRING,
 	distance_to_melanies DECIMAL(20,10),
 	user_name STRING
 )
 BASE_LOCATION = $table_name
 AS
 SELECT TOP 100
 	point_id,
 	trail_name,
 	coord_pair,
 	distance_to_melanies,
 	CURRENT_USER()
 FROM MELS_SMOOTHIE_CHALLENGE_DB.TRAILS.SMV_CHERRY_CREEK_TRAIL;
```

<p>An Apache Iceberg table is created using the data from the <code>SMV_CHERRY_CREEK_TRAIL</code> materialized view. The table includes point ID, trail name, coordinate pair, distance to Melanie's Café, and user name. The first 100 records are selected from the source view and inserted into the Iceberg table during its creation.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796968639023_Create_100_rows_from_the_DLKW09_view_JLPaWNMkMB.png)

##### 8. Validate the table

<p>The created Iceberg table is verified using SQL SELECT and COUNT queries. The records are retrieved and arranged according to their point IDs to examine the stored information. The total number of records is checked to ensure that the table contains the expected 100 rows.</p><table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The table behaves like a normal Snowflake table.<br>Expected: ICEBERG_ROW_COUNT = 100.</span></p></td></tr></tbody></table><p></p>

```sql
SELECT *
 FROM IDENTIFIER($table_name)
 ORDER BY point_id;

 SELECT COUNT(*) AS iceberg_row_count
 FROM IDENTIFIER($table_name);
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796968714482_Validate_the_table_Qcd7-lnZA.png)

##### 9. Update the Iceberg Table

<p>The Iceberg table is updated using an SQL <code>UPDATE</code> statement. The <code>USER_NAME</code> column is modified for the record having <code>POINT_ID = 1</code>, assigning the value <code>I am amazing!!</code>. A SELECT query is executed to verify that the modification has been applied successfully. This demonstrates the ability to update existing records in an Apache Iceberg table.</p><table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p><span style="color: rgb(23, 54, 93);"><strong>CHECKPOINT&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">The row with POINT_ID = 1 contains the updated text.<br>Expected: USER_NAME = I am amazing!!</span></p></td></tr></tbody></table><table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(244, 177, 131);"><p><span style="color: rgb(23, 54, 93);"><strong>SESSION NOTE&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">If $TABLE_NAME is undefined because you opened a new worksheet/session, rerun: SET table_name = 'CCT_' || CURRENT_ACCOUNT();</span></p></td></tr></tbody></table><p></p>

```sql
UPDATE IDENTIFIER($table_name)
 SET user_name = 'I am amazing!!'
 WHERE point_id = 1;

 SELECT point_id, user_name
 FROM IDENTIFIER($table_name)
 WHERE point_id = 1;


```

![](https://ik.imagekit.io/atominc/labdocs/steps/1796968771128_Update_the_Iceberg_Table_ADJjhE_ru.png)

#### Expected output

<p><span style="color: rgb(0, 0, 0);"><strong>Run the DORA Check</strong></span></p><p>The final output is validated using the DORA <code>DLKW10</code> grading query provided on page 7 of the PDF. The query checks the row count of the Iceberg table created in <code>MY_ICEBERG_DB</code> using Snowflake's <code>INFORMATION_SCHEMA.TABLES</code>. It identifies the table using the <code>CCT_%</code> naming pattern and compares the actual row count with the expected value of 100.</p><table style="width: 586px;"><colgroup><col style="width: 586px;"></colgroup><tbody><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(226, 240, 217);"><p></p></td></tr><tr><td colspan="1" rowspan="1" colwidth="586" style="background-color: rgb(252, 228, 214);"><p><span style="color: rgb(23, 54, 93);"><strong>DO NOT MODIFY&nbsp; </strong></span><span style="color: rgb(0, 0, 0);">Keep the step, database, CCT_% naming pattern, table type, expected value, and description unchanged. Fix the Iceberg table if grading fails.</span></p></td></tr></tbody></table><p>Thus, an external volume was configured to connect Snowflake with Amazon S3 storage, and an Apache Iceberg database and table were created. The table was populated with 100 trail records from the existing materialized view, and an update operation was performed to modify a record. Successful completion can be verified using the <code>DLKW10</code> grading query.</p>

```sql
SELECT GRADER(step, (actual = expected), actual, expected, description)
    	AS graded_results
 FROM (
 	SELECT
     	'DLKW10' AS step,
     	(
         	SELECT row_count
         	FROM MY_ICEBERG_DB.INFORMATION_SCHEMA.TABLES
         	WHERE table_catalog = 'MY_ICEBERG_DB'
           	AND table_name LIKE 'CCT_%'
           	AND table_type = 'BASE TABLE'
     	) AS actual,
     	100 AS expected,
     	'Iceberg table created and populated!' AS description
 );


```

![](https://ik.imagekit.io/atominc/labdocs/modules/1796968830346_Run_the_DORA_Check_knLt9zWqBV.png)
