# Data WareHousing

- Source: https://labdocs.atomapps.space/
- Publicly open backup: hidden=false; locked=false
- Group: SnowFlake

## Lab: Account Creation

### Module: Snowflake Account Creation & Snowflake University Onboarding

#### Explanation

<p>• Distinguish a Snowflake trial account from a Snowflake University learning account.</p><p>• Create and activate a Snowflake trial safely.</p><p>• Identify the cloud platform, region, edition, and account URL.</p><p>• Navigate Snowsight and run a simple verification query.</p><p>• Discover Snowflake University courses, tracks and badges.</p><p>• Understand DORA account locator, learning-account email and badge progress.</p><p>• Apply basic cost-control and security practices.</p><p></p><p><span style="color: rgb(101, 54, 172);"><strong>TRIAL POLICY&nbsp; </strong></span>The standard self-service trial currently advertises 30 days and $400 in credits. Eligibility and offers may differ; use the terms shown at signup. No payment information is required to start the standard trial.</p><p><span style="color: rgb(101, 54, 172);"><strong>IMPORTANT&nbsp; </strong></span>University accounts and Snowflake trial accounts may use different email addresses. Badges attach to the Snowflake University learning profile, not automatically to the email used for the Snowflake trial.</p>

#### Overview

<table style="min-width: 50px;"><colgroup><col style="min-width: 25px;"><col style="min-width: 25px;"></colgroup><tbody><tr><td><p><span style="color: rgb(54, 95, 145);"><strong>Concept</strong></span></p></td><td><p><span style="color: rgb(54, 95, 145);"><strong>Explanation</strong></span></p></td></tr><tr><td><p><span style="color: rgb(54, 95, 145);"><strong>Snowflake trial account</strong></span></p></td><td><p><span style="color: rgb(54, 95, 145);">Cloud environment where you run SQL, store data and create warehouses.</span></p></td></tr><tr><td><p><span style="color: rgb(54, 95, 145);"><strong>Snowsight</strong></span></p></td><td><p><span style="color: rgb(54, 95, 145);">Browser interface for working in a Snowflake account.</span></p></td></tr><tr><td><p><span style="color: rgb(54, 95, 145);"><strong>Snowflake University</strong></span></p></td><td><p><span style="color: rgb(54, 95, 145);">Learning portal at </span><a target="_blank" rel="noopener noreferrer nofollow" href="http://learn.snowflake.com"><span style="color: rgb(54, 95, 145);">learn.snowflake.com</span></a><span style="color: rgb(54, 95, 145);"> for learning tracks, courses and achievements.</span></p></td></tr><tr><td><p><span style="color: rgb(54, 95, 145);"><strong>Virtual warehouse</strong></span></p></td><td><p><span style="color: rgb(54, 95, 145);">Compute resource that executes queries and consumes credits while running.</span></p></td></tr><tr><td><p><span style="color: rgb(54, 95, 145);"><strong>Account locator / identifier</strong></span></p></td><td><p><span style="color: rgb(54, 95, 145);">Identifiers used to associate a Snowflake account with learning labs and DORA grading.</span></p></td></tr><tr><td><p><span style="color: rgb(54, 95, 145);"><strong>DORA</strong></span></p></td><td><p><span style="color: rgb(54, 95, 145);">Automated grader in certain Hands-On Essentials workshops; validates workshop evidence.</span></p></td></tr></tbody></table><p></p>

#### Flow

```json
[]
```

#### Procedure

##### 1. Prepare for registration

<p>1. Use an institution email inbox.</p><p>2. Keep a modern browser available and allow the Snowflake site to open activation pages.</p><p>3. Have a password manager ready.</p><p><span style="color: rgb(101, 54, 172);"><strong>CHECKPOINT&nbsp; </strong></span>Email inbox and browser are ready.</p><p></p>

##### 2. Open the official Snowflake trial signup

<p>1. Navigate to <a target="_blank" rel="noopener noreferrer nofollow" href="https://signup.snowflake.com/">https://signup.snowflake.com/</a></p><p>2. Confirm that the page says Create a Snowflake account or Start trial.</p><p>3. Read the currently displayed trial terms and fields.</p>

##### 3. Fill out the signup form

<p>1. Enter the required name, <span style="color: rgb(255, 0, 0);">work/education email</span>, and organization or similar details as requested by the live form.</p><p>2. Complete any required consent or confirmation fields.</p><p>3. Submit the signup form.</p><p><span style="color: rgb(101, 54, 172);"><strong>CHECKPOINT&nbsp; </strong></span>The form reports that the activation email or next action has been sent.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796579095570_Fill_out_the_signup_form_EPgC68IZ1.png)

##### 4. Select Snowflake configuration

<p>1. Where prompted, review Snowflake Edition (for example, Standard or Enterprise).</p><p>2. Review available cloud platforms such as AWS, Azure, and Google Cloud.</p><p>3. Select the cloud platform, edition and region specified by your course or trainer; otherwise choose an available suitable region.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796579107822_Select_Snowflake_configuration_EowyF7Wh5.png)

##### 5. Activate the new Snowflake account

<p>1. Open the message from Snowflake in your email inbox.</p><p>2. Check Spam/Junk if the message is absent.</p><p>3. Choose the activation link.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796579180598_click_the_activation_link_uSCGLXt-e.png)

##### 6. Save the Snowflake account URL

<p>1. Open the activated Snowflake account link.</p><p>2. Copy the full account URL to your personal training notes (for example, <a target="_blank" rel="noopener noreferrer nofollow" href="https://organization-account.snowflakecomputing.com">https://organization-account.snowflakecomputing.com</a>).</p><p>3. Record your organization/account identifier and the account locator where available.</p><p>4. Never share passwords, recovery codes or session tokens in class screenshots.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796579203810_click_the_activation_link_i1Q-wfpPvI.png)

##### 7. Sign in to Snowsight

<p>1. Open the account URL and sign in.</p><p>2. Complete authentication requirements if prompted.</p><p>enter username as employee id and username</p><p>3. Locate the navigation menu, Workspaces/Worksheets area, and your profile/account menu.</p><p>4. Check that you are working in the intended account.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796580078885_Sign_in_to_Snowsight_jlRH4YEg2.png)

##### 8. Record account setup details

<p>1. Record: account URL, edition, cloud platform, region, and trial start date.</p><p>2. Record only the account locator/identifier required by your specific course.</p><p>3. Store any administrative details securely and do not publish them in class documents.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796580095358_Record_account_setup_details_eG2UyW3kV.png)

##### 9. Open Snowflake University

<p>1. Navigate to <a target="_blank" rel="noopener noreferrer nofollow" href="https://learn.snowflake.com/en/courses/OD-ESS-DWW/">https://learn.snowflake.com/en/courses/OD-ESS-DWW/</a></p><p>2. Read its prerequisites and workload.</p><p>3. Choose Enroll action.</p><p></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796580127427_Open_Snowflake_University_39u9g98eV.png)

##### 10. Create or access your learning profile

<p>1. Follow the University login/registration pathway displayed; it may involve Snowflake Community or a partner identity.</p><p>2. Create or sign in to the learner profile using the prompted authentication method.</p><p>3. Verify your learning-profile email in account settings.</p><p>4. Record which email is linked to your course progress.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796580184280_Create_or_access_your_learning_profile_gixoq9KuK.png)

##### 11. Sign In to Your Snowflake Learning Account

![](https://ik.imagekit.io/atominc/labdocs/steps/1796580250488_Screenshot_2026-12-06_232207_XczUaVlso.png)

<ol><li><p>On the Snowflake Welcome page, enter the email address associated with your Snowflake Community or University account.</p></li><li><p>Choose <strong>Continue</strong>.</p></li><li><p>If you already have an account, the <strong>Enter Your Password</strong> page will appear.</p></li><li><p>Enter your existing account password.</p></li><li><p>Choose <strong>Continue</strong> to proceed.</p></li></ol><p></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796580264156_Screenshot_2026-12-06_232231_9B9h-Tv0a.png)

##### 12. Verify Your Email and Create Your Account

![](https://ik.imagekit.io/atominc/labdocs/steps/1796580283424_Screenshot_2026-12-06_232506_bPEJEv5c5.png)

<ol><li><p>On the <strong>Verify Your Identity</strong> page, Snowflake will send a verification code to your registered email address.</p></li><li><p>Open your email inbox and locate the verification message.</p></li><li><p>Copy the verification code from the email.</p></li><li><p>Return to the Snowflake verification page.</p></li><li><p>Enter the code in the <strong>6-digit code</strong> field.</p></li><li><p>Choose <strong>Continue</strong>.</p></li><li><p>On the <strong>Create Your Account</strong> page, enter a new password.</p></li><li><p>Ensure that your password satisfies all the security requirements displayed on the screen.</p></li><li><p>Choose <strong>Continue</strong> to create your account.</p></li></ol><p></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796580311196_Screenshot_2026-12-06_232525_HnsYlen6R.png)

##### 13. Secure Your Account Using Multi-Factor Authentication

![](https://ik.imagekit.io/atominc/labdocs/steps/1796580329011_Screenshot_2026-12-06_232733_s8QNKde7QN.png)

<ol><li><p>On the <strong>Keep Your Account Safe</strong> page, select an authentication method.</p></li><li><p>The available options shown are:</p><ul><li><p><strong>Fingerprint or Face Recognition</strong></p></li><li><p><strong>Google Authenticator </strong>(Android : <a target="_blank" rel="noopener noreferrer nofollow" href="https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2">https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2</a> , IOS :&nbsp; <a target="_blank" rel="noopener noreferrer nofollow" href="https://apps.apple.com/us/app/google-authenticator/id388497605">https://apps.apple.com/us/app/google-authenticator/id388497605</a>&nbsp;)</p></li></ul></li><li><p>For this procedure, choose <strong>Google Authenticator or similar</strong>.</p></li><li><p>Open an authenticator application on your mobile device.</p></li><li><p>Scan the QR code displayed on the <strong>Secure Your Account</strong> page.</p></li><li><p>The authenticator application will generate a one-time verification code.</p></li><li><p>Enter the generated code in the <strong>Enter your one-time code</strong> field.</p></li><li><p>Choose <strong>Continue</strong> to complete the verification.</p></li></ol><p></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1796580339195_Screenshot_2026-12-06_232748_tbacfMMTg.png)

##### 14. Access Snowflake University After Account Creation

<p>Open a new browser tab.</p><ol><li><p>Navigate to the <strong>Snowflake Data Warehousing Workshop (Badge 1)</strong>:</p><p><a target="_blank" rel="noopener noreferrer nofollow" href="https://learn.snowflake.com/en/courses/OD-ESS-DWW/">https://learn.snowflake.com/en/courses/OD-ESS-DWW/</a></p></li><li><p>Sign in using your Snowflake University learning account if prompted.</p></li><li><p>Open the <strong>Data Warehousing Workshop</strong> course.</p></li><li><p>Choose <strong>Enroll</strong> or <strong>Continue Learning</strong>, whichever is displayed.</p></li><li><p>Locate the course lessons and hands-on exercises.</p></li><li><p>Begin the learning activities according to your trainer's instructions.</p></li></ol><p></p>

## Lab: DORA Setup & LAB Initialisation

- Lab link (browse): https://learn.snowflake.com/en/courses/OD-ESS-DWW/

### Module: DB's Creation

#### Explanation

<p><span style="color: rgb(0, 0, 0);">When you activated your account it would have opened your trial in a new browser tab, but just in case you closed that tab or lost track of it, remember you can always go back to your email inbox and find an email that will give you the link to your Snowflake Trial account.</span></p><p>This lab guides learners through the initial Snowflake database setup required for the Data Warehousing DORA exercises. Learners create a new database, examine its automatically generated schemas, transfer database ownership to the <code>SYSADMIN</code> role,</p><p>and finally switch their active role from <code>ACCOUNTADMIN</code> to <code>SYSADMIN</code>. This setup ensures that the database is properly organized and managed using Snowflake’s recommended role-based access structure.</p>

#### Overview

<p>In this lab, you will:</p><ol><li><p>Access your Snowflake Trial account.</p></li><li><p>Navigate to <strong>Catalog → Database Explorer</strong>.</p></li><li><p>Create a new database such as <code>DEMO_DB</code>.</p></li><li><p>View the schemas created inside the database.</p></li><li><p>Explore the objects available within each schema.</p></li><li><p>Transfer ownership of the database to the <code>SYSADMIN</code> role.</p></li><li><p>Switch the active system role back to <code>SYSADMIN</code>.</p></li></ol><p></p>

#### Flow

```json
[
  {
    "id": "f236d84e64",
    "label": "Open Catalog",
    "type": "start"
  },
  {
    "id": "2af8d20e26",
    "label": "Goto Database Explorer",
    "type": "process"
  },
  {
    "id": "820f306b89",
    "label": "Create DataBase \"DEMO_DB\"",
    "type": "process"
  },
  {
    "id": "80084023c7",
    "label": "View SCHEMAS",
    "type": "decision"
  },
  {
    "id": "7f6e2caba4",
    "label": "Transfer Ownership",
    "type": "process"
  },
  {
    "id": "63b116dda3",
    "label": "Verify the DB",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Create the DATABASE and SCHEMAS

<p><span style="color: rgb(0, 0, 0);">NOTE: The Sandbox_DB and Sandbox_WH are new additions to Trial Accounts that began for some accounts in early 2025.</span></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785167250881_Create_a_New_Database_uYVlXS3qW.webp)

<p>DB name : <span style="color: rgb(255, 255, 255);"><mark data-color="#9900ff" style="background-color: rgb(153, 0, 255); color: inherit;">DEMO_DB</mark></span></p>

##### 2. View SCHEMAS

![](https://ik.imagekit.io/atominc/labdocs/steps/1785167257073_view_the_schema_1mlW_R8iB.webp)

##### 3. Explore Your New Database

<ol><li><p>How many schemas are included in your database?</p></li><li><p>What are the names of the schemas? </p></li><li><p>What is inside each of the schemas? Are there lots of objects, just a few, or none?</p></li></ol><p></p>

##### 4. Transfer Ownership of Your New Database

<p><strong>Transfer Ownership of Your Database to the SYSADMIN Role</strong></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785168672772_Transfer_Ownership_of_Your_Database_to_the_SYSADMIN_Role_zieqTus1g.webp)

##### 5. Switch Your System Role Back to SYSADMIN

![](https://ik.imagekit.io/atominc/labdocs/steps/1785168778407_switch_back_to_sysadmin_r8Qcl6v9V.webp)

#### Expected output

<p>A new Snowflake database is successfully created and displayed in <strong>Database Explorer</strong>. The database contains its default schemas, and its ownership is transferred from <code>ACCOUNTADMIN</code> to <code>SYSADMIN</code>. The active system role is then changed to <code>SYSADMIN</code>, allowing the learner to explore and manage the newly created database during the upcoming lab activities.</p>

### Module: Roles & Access

#### Explanation

<p>This lab introduces Snowflake’s role-based access and ownership model. Learners work with the <code>SYSADMIN</code> and <code>ACCOUNTADMIN</code> roles to understand how access to databases, schemas, and warehouses is controlled through ownership.</p><p>The lab also demonstrates that creating objects while using the correct role can prevent unnecessary ownership transfers later.</p>

#### Overview

<p>In this lab, you will:</p><ol><li><p>Give the <code>SYSADMIN</code> role access to the <code>PUBLIC</code> schema.</p></li><li><p>Complete a challenge lab by creating a database named <code>UTIL_DB</code>.</p></li><li><p>Ensure that both <code>UTIL_DB</code> and its <code>PUBLIC</code> schema are owned by <code>SYSADMIN</code>.</p></li><li><p>Review the warehouses available in the Snowflake Trial account.</p></li><li><p>Transfer ownership of the <code>COMPUTE_WH</code> warehouse from <code>ACCOUNTADMIN</code> to <code>SYSADMIN</code>.</p></li></ol><p></p>

#### Flow

```json
[
  {
    "id": "7a270eda66",
    "label": "Goto DEMO_DB",
    "type": "process"
  },
  {
    "id": "dcab45dce1",
    "label": "Select PUBLIC Schema",
    "type": "process"
  },
  {
    "id": "51ff8bb4de",
    "label": "Give the SYSADMIN role access to the PUBLIC schema",
    "type": "process"
  },
  {
    "id": "d0ec8d362f",
    "label": "Create \"UTIL_DB\" from Account Admin",
    "type": "io"
  },
  {
    "id": "274db1e9e1",
    "label": "Transfer \"UTIL_DB\" Ownership to SYSADMIN",
    "type": "io"
  },
  {
    "id": "111dee1d3d",
    "label": "Goto Compute",
    "type": "process"
  },
  {
    "id": "76719090d3",
    "label": "Transfer the COMPUTE_WH warehouse to SYSADMIN",
    "type": "io"
  },
  {
    "id": "215aa40a56",
    "label": "Verify Ownerships",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Give SYSADMIN "Access" to the PUBLIC Schema

![](https://ik.imagekit.io/atominc/labdocs/steps/1785170113641_Give_SYSADMIN_Access_to_the_PUBLIC_Schema_4xhdNmp4D.webp)

##### 2. Role, Creation, & Ownership Challenge Lab!

<p>This is a Challenge Lab! Challenge Labs are different from other labs because we don't give you the step-by-step instructions. Instead, we give you the end goal and expect you to use the skills you learned in earlier labs to complete the work. <span style="color: rgb(192, 57, 43);"><strong>Challenge labs are required.</strong></span></p><p>Good Luck!</p><p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#9900ff" style="background-color: rgb(153, 0, 255); color: inherit;">Create a new database and name it UTIL_DB. This database and the PUBLIC schema should be owned by SYSADMIN.</mark></strong></span></p><p><strong>HINT:</strong> If you set your role to SYSADMIN before you create the database, it will automatically be owned by SYSADMIN. You won't have to do any transfers of ownership. If you forget to set your role to SYSADMIN before creating the UTIL_DB, you will need to transfer ownership to SYSADMIN.</p><p></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785170954390_Does_Your_Databases_Page_Look_Like_This__Now_tDsPm9laj.webp)

##### 3. CHALLENGE LAB: Make the Warehouse Available to SYSADMIN

<p>There are different ways to make a compute resource available to different roles, but as we saw with databases, sometimes the easiest way to grant access is to transfer ownership to a lower role. &nbsp;Since the ACCOUNTADMIN role is in the same tree as the SYSADMIN role, ACCOUNTADMIN will still have access to the warehouse, even if SYSADMIN is the owner.</p><p>Transfer the COMPUTE_WH warehouse to SYSADMIN.</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785169037310_CHALLENGE_LAB_Make_the_Warehouse_Available_to_SYSADMIN_RDLc3E6_C.webp)

#### Expected output

<p>The <code>UTIL_DB</code> database is successfully created and appears in <strong>Database Explorer</strong> with its <code>PUBLIC</code> schema. Both the database and the schema are owned by the <code>SYSADMIN</code> role.</p><p>The <code>COMPUTE_WH</code> warehouse is also transferred to <code>SYSADMIN</code>, allowing the role to manage and use the warehouse. Since <code>ACCOUNTADMIN</code> is higher in the role hierarchy, it continues to retain access even after ownership is transferred to <code>SYSADMIN</code>.</p>

### Module: Challenge Lab - Uncle YER

#### Explanation

<p>This challenge lab applies the Snowflake setup skills learned in the previous activities. Learners create a structured database environment for the fictional <strong>Uncle Yer</strong> project, configure schemas, work inside a SQL file, create a table, inspect its definition, and insert data into it.</p><p>The activity also reinforces the importance of using the correct role and context. The <code>SYSADMIN</code> role must be able to access the required databases and schemas, while the selected database, schema, warehouse, and role must be correct before executing SQL commands.</p>

#### Overview

<p></p>

#### Flow

```json
[
  {
    "id": "abb885a0a4",
    "label": "Goto Catalog > Database Explorer",
    "type": "start"
  },
  {
    "id": "f568286b17",
    "label": "Create GARDEN_PLANTS Database as SYSADMIN",
    "type": "process"
  },
  {
    "id": "0eb716734e",
    "label": "Drop the PUBLIC schema",
    "type": "process"
  },
  {
    "id": "eb39fe86d6",
    "label": "Create VEGGIES, FRUITS and FLOWERS Schemas",
    "type": "process"
  },
  {
    "id": "79bc6823e4",
    "label": "Verify Database & Schemas",
    "type": "decision"
  },
  {
    "id": "a800a8f5cd",
    "label": "Create Snowflake Worksheet",
    "type": "process"
  },
  {
    "id": "6adc892519",
    "label": "Execute SQL Queries in Worksheet",
    "type": "io"
  },
  {
    "id": "5c14b845fa",
    "label": "Create ROOT_DEPTH Table",
    "type": "process"
  },
  {
    "id": "be7a2b477a",
    "label": " Find & View the Definition of ROOT_DEPTH Table",
    "type": "process"
  },
  {
    "id": "06830c29e8",
    "label": "insert records into ROOT_DEPTH Table",
    "type": "io"
  },
  {
    "id": "908d854a99",
    "label": "Verify Database, Table & Records",
    "type": "end"
  }
]
```

#### Procedure

##### 1. DB & SCHEMA for Uncle Yer

<p><strong>Uncle Yer Needs a Database and some Schemas</strong></p>

```text
1. Set your role to SYSADMIN.
2. Create a Database and name it GARDEN_PLANTS.
3. Drop the PUBLIC schema that was automatically created when you created your GARDEN_PLANTS database.
4. Create three new schemas in your GARDEN_PLANTS database. Name them VEGGIES, FRUITS and FLOWERS.
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785169081777_Set_Up_Uncle_Yer_s_Database___Schemas_y95NE7ccD.webp)

##### 2. Worksheet Setup

<p>In September 2025, Snowflake introduced Workspaces, which combines the functionality of Worksheets, Notebooks, File Manager, Query History, Results / Output, and the Database Explorer into a new, integrated development environment.</p><p>Workspaces will be the new default editor and replace Worksheets.</p>

```text
1. click on create near home button to create a SQL file
2. rename the file to any name 
3. type the SQL code below and click on Run
```

```sql
select 'hello!';
select 'hello!' as "Greeting";
```

##### 3. SQL File & Execution

<p><span style="color: rgb(0, 0, 0);">Every .sql file has 4 dropdown menus near the top. Two are in the upper right corner and two are close to the first line of code. Which two are near the code? Which two are in the upper right corner?</span></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785169121492_Worksheet_Context_Menus_lo-Y328h7.webp)

##### 4. ROOT_DEPTH Table - Challenge Lab

<p>Make sure SYSADMIN can see all the databases and schemas that have been created. If that role cannot see everything that ACCOUNTADMIN can see, FIX IT. As ACCOUNTADMIN you can Transfer Ownership or drop the object. Then, you can recreate the objects while your role is set to SYSADMIN.</p><p>Also, make sure there is no PUBLIC schema in the GARDEN_PLANTS database. You were supposed to delete that, remember?</p><p>You will encounter issues later if this is not fixed now.</p>

```sql
--Be sure to set your context menus
create or replace table ROOT_DEPTH (
   ROOT_DEPTH_ID number(1), 
   ROOT_DEPTH_CODE text(1), 
   ROOT_DEPTH_NAME text(7), 
   UNIT_OF_MEASURE text(2),
   RANGE_MIN number(2),
   RANGE_MAX number(2)
   ); 
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785171321081_create_your_root_depth_table_SDwRGhnfz.webp)

##### 5. Find & View the Definition of Your Table

![](https://ik.imagekit.io/atominc/labdocs/steps/1785169187251_View_the_Definition_of_Your_Table_lFH6rW5sA.webp)

##### 6. Getting Rows of Data Into Table & Preview

<p>Before the end of this workshop you will have experience loading data:</p><ol><li><p>Using an INSERT statement from the Worksheet.</p></li><li><p>Using the Load Data Wizard.</p></li><li><p>Using COPY INTO statements.</p></li></ol><p></p>

```sql
insert into root_depth 
values
(
    1,
    'S',
    'Shallow',
    'cm',
    30,
    45
);
```

##### 7. Challenge Lab

<p><strong>Add Two More Rows to the ROOT_DEPTH Table</strong></p><p>Edit the Insert Statement (twice) and run it (twice) to add two additional rows in your ROOT_DEPTH table.</p>

```text
1. Run your SELECT * to view all three rows of your ROOT_DEPTH table.

2. Compare your results with the screenshot shown here.
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785169243015_Add_Two_More_Rows_to_the_ROOT_DEPTH_Table_uZKSCu3vB.webp)

#### Expected output

<p>The <code>GARDEN_PLANTS</code> database is successfully created under the <code>SYSADMIN</code> role and contains the following schemas:</p><ul><li><p><code>VEGGIES</code></p></li><li><p><code>FRUITS</code></p></li><li><p><code>FLOWERS</code></p></li><li><p><code>INFORMATION_SCHEMA</code></p></li></ul><p>The <code>PUBLIC</code> schema is not present.</p><p>A table named <code>ROOT_DEPTH</code> is created with the following columns:</p><ul><li><p><code>ROOT_DEPTH_ID</code></p></li><li><p><code>ROOT_DEPTH_CODE</code></p></li><li><p><code>ROOT_DEPTH_NAME</code></p></li><li><p><code>UNIT_OF_MEASURE</code></p></li><li><p><code>RANGE_MIN</code></p></li><li><p><code>RANGE_MAX</code></p></li></ul><p>The table definition can be viewed from Database Explorer. After completing the insert operations, the <code>ROOT_DEPTH</code> table contains three rows.</p>

### Module: Resource Monitor Setup

#### Explanation

<p><span style="color: rgb(36, 158, 220);"><strong>Defining "Warehouse" in Snowflake:</strong></span></p><ul><li><p>People who have been working with data for awhile might think of the term "Data Warehouse" as referring to a special collection of data structures, but in Snowflake, warehouses don't store data.</p></li><li><p>In Snowflake, Warehouses are "workforces" -- they are used to perform the processing of data.</p></li><li><p>When you create a Warehouse in Snowflake, you are defining a "workforce."</p></li></ul><p><span style="color: rgb(36, 158, 220);"><strong>Teams are Clusters, Team Members are Servers:</strong></span></p><ul><li><p>In the video, the workforce of each warehouse is a team. A small warehouse has a small team, but just one team. An extra-large warehouse has a large team, but just one team. &nbsp;</p></li><li><p>Snowflake Warehouse Sizes like eXtra-Small, Small, Medium, etc. all have one cluster. A small warehouse has one cluster made up of just a few servers. A larger warehouse has one cluster, made up of more servers.</p></li></ul><p><span style="color: rgb(36, 158, 220);"><strong>Scaling Up and Down:</strong></span></p><ul><li><p>Changing the size of warehouse changes the number of servers in the cluster.</p></li><li><p>Changing the size of an existing warehouse is called scaling up or scaling down.</p></li></ul><p><span style="color: rgb(36, 158, 220);"><strong>Scaling In and Out:</strong></span></p><ul><li><p>If multi-cluster/elastic warehousing is available (Enterprise edition or above) a warehouse is capable of scaling out in times of increased demand. &nbsp;(Adding temporary teams, made up of a collection of temporary workers).</p></li><li><p>If multi-cluster scaling out takes place, clusters are added for the period of demand and then clusters are removed (snap back) when demand decreases. (Removing temporary teams).</p></li><li><p>The number of servers in the original cluster dictates the number of servers in each cluster during periods where the warehouse scales out by adding clusters.</p></li></ul><p></p>

#### Overview

<p>This lab introduces Snowflake warehouses and resource monitoring. In Snowflake, a warehouse does not store data. It acts as the compute workforce responsible for processing queries and other data operations.</p><p>Warehouse size determines the number of servers available in a cluster. Increasing or decreasing the warehouse size is called <strong>scaling up or scaling down</strong>. In editions that support multi-cluster warehouses, Snowflake can also add or remove clusters based on workload demand, which is known as <strong>scaling out or scaling in</strong>.</p><p>Because warehouse activity consumes Snowflake credits, a resource monitor is configured to track usage and prevent unexpected credit consumption.</p>

#### Flow

```json
[
  {
    "id": "e3a278a798",
    "label": "Goto Admin",
    "type": "start"
  },
  {
    "id": "5df831f440",
    "label": "Goto Resource Monitors",
    "type": "process"
  },
  {
    "id": "e87675e43a",
    "label": "Create new Resource Monitor",
    "type": "process"
  },
  {
    "id": "d08652d313",
    "label": "Setup Resource Quota Config & Apply",
    "type": "io"
  },
  {
    "id": "e7c1f776db",
    "label": "Verify the Resource Monitor",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Set Up A Resource Monitor

![](https://ik.imagekit.io/atominc/labdocs/steps/1785169500266_Set_Up_A_Resource_Monitor_pf8aqGbWE.webp)

<p>Name : <span style="color: rgb(255, 255, 255);"><mark data-color="#9900ff" style="background-color: rgb(153, 0, 255); color: inherit;">daily_3_credit_limit</mark></span></p>

#### Expected output

<p>A resource monitor is successfully created in Snowflake with a defined credit quota, monitoring frequency, schedule, and usage thresholds.</p><p>The monitor tracks account or warehouse credit consumption and performs the configured actions when usage approaches or reaches the defined limit. This helps prevent uncontrolled compute usage and unexpected credit exhaustion.</p><blockquote><p><span style="color: rgb(255, 0, 0);"><strong>Just because additional compute power is available does not mean it should be used without limits. Always monitor Snowflake credit consumption using a resource monitor.</strong></span></p></blockquote><p></p>

### Module: Dora Lab Setup

#### Explanation

<p>This lab configures Snowflake University’s <strong>D.O.R.A. Auto-Grader</strong>, where D.O.R.A. stands for <strong>Diagnostic Online Results Assessor</strong>. The grader is used to verify whether later Snowflake lab activities have been completed correctly.</p><p>The setup connects Snowflake to the DORA grading service through an API integration. An external function named <code>GRADER</code> is then created inside the <code>UTIL_DB.PUBLIC</code> schema.</p><p>When the function is called, it compares the learner’s actual result with the expected result and returns a structured grading response.</p>

#### Flow

```json
[
  {
    "id": "2d0549411c",
    "label": "Create Worksheet & name it \"DORA\"",
    "type": "start"
  },
  {
    "id": "d286ad4ac7",
    "label": "Set Role & DB , Schema (Account Admin, UTIL_DB, PUBLIC)",
    "type": "process"
  },
  {
    "id": "60543d0bc2",
    "label": "Create an API Integration",
    "type": "io"
  },
  {
    "id": "8e1aa56e96",
    "label": "Create the GRADER Function",
    "type": "io"
  },
  {
    "id": "08d508bab2",
    "label": "Verify GRADER Function (DORA)",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Meet DORA....!

![](https://ik.imagekit.io/atominc/labdocs/steps/1785171644085_dora_naming_AW7qxBIaG.webp)

##### 2. Create an API Integration......

<p></p>

```sql
use role accountadmin;

create or replace api integration dora_api_integration
api_provider = aws_api_gateway
api_aws_role_arn = 'arn:aws:iam::321463406630:role/snowflakeLearnerAssumedRole'
enabled = true
api_allowed_prefixes = ('https://awy6hshxy4.execute-api.us-west-2.amazonaws.com/dev/edu_dora');
```

##### 3. Create the GRADER Function

```sql
use role accountadmin;  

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

```sql
use role accountadmin;
use database util_db; 
use schema public; 

select grader(step, (actual = expected), actual, expected, description) as graded_results from
(SELECT 
 'DORA_IS_WORKING' as step
 ,(select 123) as actual
 ,123 as expected
 ,'Dora is working!' as description
); 
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785169681196_dora_is_working_vCknqR-B6.webp)

##### 4. FailSafe (Only Follow if Grader shows ERROR) else SKIP

<p>If you get a message saying the <strong>GRADER function doesn't exist</strong>, check to make sure your role is set to ACCOUNTADMIN in the upper right corner of the worksheet!</p><p>If you still get an error, type <strong><em>show functions in account;</em></strong> in a worksheet.</p><p>If your GRADER function is not in your UTIL_DB.PUBLIC schema, you have two options:</p><ol><li><p>1) Move the function by renaming it. Something like:</p><ol><li><p>ALTER FUNCTION GARDEN_PLANTS.VEGGIE.GRADER RENAME TO UTIL_DB.PUBLIC.GRADER</p></li></ol></li><li><p>2) Edit the USE DATABASE line before running any GRADER calls.</p></li></ol><p></p>

#### Expected output

<p>The API integration and external <code>GRADER</code> function are successfully created. Running the test query produces a grading result containing:</p><ul><li><p>Step: <code>DORA_IS_WORKING</code></p></li><li><p>Actual value: <code>123</code></p></li><li><p>Expected value: <code>123</code></p></li><li><p>Passed status: <code>TRUE</code></p></li><li><p>Description: <code>Dora is working!</code></p></li></ul><p>The result confirms that Snowflake can communicate with the DORA grading service and that the <code>GRADER</code> function is ready to verify upcoming lab exercises.</p><p>The learner should also be able to locate and debug the function using <code>SHOW FUNCTIONS IN ACCOUNT</code> when any role, database, or schema-context issue occurs.</p>

### Module: Dora Check

#### Explanation

<p>This lab uses the DORA auto-grader to verify that the initial Snowflake database, schema, and table setup has been completed correctly. The checks query Snowflake’s <code>INFORMATION_SCHEMA</code>, which stores metadata about objects such as databases, schemas, tables, views, and row counts.</p><p>Each DORA check compares the actual metadata in the learner’s Snowflake account with an expected value. Learners must correct their lab configuration when a check fails and must never modify the DORA validation code merely to produce a green result.</p>

#### Overview

<p>In this lab, you will:</p><ol><li><p>Understand metadata as <strong>data about data</strong>.</p></li><li><p>Use <code>INFORMATION_SCHEMA</code> to inspect Snowflake objects.</p></li><li><p>Set the DORA execution context to:</p><ul><li><p>Database: <code>UTIL_DB</code></p></li><li><p>Schema: <code>PUBLIC</code></p></li><li><p>Role: <code>ACCOUNTADMIN</code></p></li></ul></li><li><p>Run five DORA validation checks.</p></li></ol><p></p>

#### Flow

```json
[
  {
    "id": "535d383147",
    "label": "Goto \"DORA\" Worksheet",
    "type": "start"
  },
  {
    "id": "2536ebf9ba",
    "label": "Set Role & DB , Schema (Account Admin, UTIL_DB, PUBLIC)",
    "type": "process"
  },
  {
    "id": "e0e3d6fbf3",
    "label": "Run \"DORA DWW01\" - Schema Check(3)",
    "type": "io"
  },
  {
    "id": "eb818d3e5b",
    "label": "Run \"DORA DWW02\" - Drop Public Schema",
    "type": "io"
  },
  {
    "id": "3f2458fe69",
    "label": "Run \"DORA DWW03\" - ROOT_DEPTH Table",
    "type": "io"
  },
  {
    "id": "6fee594acc",
    "label": "Run \"DORA DWW04\" - UTIL_DB Schemas",
    "type": "io"
  },
  {
    "id": "88bec6ccd1",
    "label": "Run \"DORA DWW05\" - ROOT_DEPTH 3 rows",
    "type": "io"
  },
  {
    "id": "d63b630004",
    "label": "Verify all DORA passed: true ",
    "type": "end"
  }
]
```

#### Procedure

##### 1. What is Metadata?

<p>The word "metadata" means "data about data."</p><p>The INFORMATION_SCHEMA that gets created in every Snowflake Database holds metadata. In other words, it holds statistics about the number of databases, schemas, tables, views and more. It also holds data about the object names and other object details.</p><p>Notice that in all the queries above, we are using the INFORMATION_SCHEMA to double-check our work and make sure we completed the tasks correctly.</p>

##### 2. DORA DWW01

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785171704772_Dora_01_4h3XvMcax.webp)

##### 3. DORA DWW02

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785171711631_Dora_02_-t03SMYoc.webp)

##### 4. DORA DWW03

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785299141568_dora_03_xgBXNdX_U.webp)

##### 5. DORA DWW04

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785172678495_dora_04_fzaNUl7gb.webp)

##### 6. DORA DWW05

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785299157468_dora_05_jxAdz3C4R.webp)

#### Expected output

<h2>Expected Output</h2><p>All five DORA checks return a successful grading result with:</p><h2><span style="color: rgb(0, 255, 0);"><strong><mark data-color="#000000" style="background-color: rgb(0, 0, 0); color: inherit;">passed: true</mark></strong></span></h2><p>The completed setup should contain:</p><ul><li><p>Three required schemas in <code>GARDEN_PLANTS</code></p></li><li><p>No <code>PUBLIC</code> schema in <code>GARDEN_PLANTS</code></p></li><li><p>One <code>ROOT_DEPTH</code> table</p></li><li><p>Two schemas in <code>UTIL_DB</code></p></li><li><p>Three rows in the <code>ROOT_DEPTH</code> table</p></li></ul><p>Successful results for <code>DWW01</code> through <code>DWW05</code> confirm that the initial Snowflake DORA lab environment has been configured correctly and is ready for the next activities.</p><p></p>

## Lab: Data Ingestion

### Module: CSV Data Ingestion

#### Explanation

<h2>Title</h2><p><strong>CSV Data Ingestion Using Snowflake’s Load Data Interface</strong></p><h2>Introduction</h2><p>Data ingestion enables structured information from external files to be brought into Snowflake for storage, analysis, and reporting. This lab introduces how files with different delimiters can be loaded into the same table while ensuring that source columns are mapped correctly to the destination structure.</p><p></p><p></p><p>A table named <code>VEGETABLE_DETAILS</code> is created in the <code>GARDEN_PLANTS.VEGGIES</code> schema to store vegetable names and root-depth codes.</p><p>The data is loaded in two parts through Snowflake’s <strong>Load Data</strong> interface:</p><ul><li><p>The first file contains comma-separated values and contributes 21 rows.</p></li><li><p>The second file contains pipe-separated values and contributes another 21 rows.</p></li></ul><p>For each file, the appropriate delimiter, header option, text-enclosure setting, and column mapping are selected. After both files are loaded, the table contains vegetable records covering the complete A-to-Z range.</p>

#### Overview

<p><strong>Required Files :</strong></p><p></p><p>File 1 (Git):</p><p><a target="_blank" rel="noopener noreferrer nofollow" href="https://github.com/atomcollectdsu-crypto/Snowflake-DWW-labfiles/blob/main/veggie_details_a_to_k_comma_opt_enclosed.csv"><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#9900ff" style="background-color: rgb(153, 0, 255); color: inherit;">veggie_details_a_to_k_comma_opt_enclosed.csv</mark></strong></span></a></p><p>File 2 (Git):</p><p><a target="_blank" rel="noopener noreferrer nofollow" href="https://github.com/atomcollectdsu-crypto/Snowflake-DWW-labfiles/blob/main/veggie_details_k_to_z_pipe.csv"><span style="color: rgb(255, 255, 255);"><mark data-color="#9900ff" style="background-color: rgb(153, 0, 255); color: inherit;">veggie_details_k_to_z_pipe.csv</mark></span></a></p>

#### Flow

```json
[
  {
    "id": "562533366f",
    "label": "Goto GARDEN_PLANTS",
    "type": "start"
  },
  {
    "id": "81651846e8",
    "label": "Create Vegetable Details Table",
    "type": "process"
  },
  {
    "id": "069a7d215e",
    "label": "Download .CSV file",
    "type": "process"
  },
  {
    "id": "8dc01bd4f0",
    "label": "file upload to VEGETABLE_DETAILS",
    "type": "io"
  },
  {
    "id": "3c21e0eb68",
    "label": "Map the headers",
    "type": "process"
  },
  {
    "id": "75870bcff3",
    "label": "Verify the records",
    "type": "decision"
  },
  {
    "id": "79d0193608",
    "label": "Download .CSV file (new)",
    "type": "process"
  },
  {
    "id": "6511105ddf",
    "label": "file upload to VEGETABLE_DETAILS",
    "type": "io"
  },
  {
    "id": "2713fa0d9f",
    "label": "Map the headers",
    "type": "process"
  },
  {
    "id": "babfa7218d",
    "label": "Verify the records",
    "type": "decision"
  },
  {
    "id": "fe0df18255",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Create a Vegetable Details Table

```sql
create table garden_plants.veggies.vegetable_details
(
plant_name varchar(25)
, root_depth_code varchar(1)    
);
```

```text
veggie_details_a_to_k_comm.csv 
download this file from the git repo shared before
```

##### 2. Upload the File Into Your Veggie Details Table!

<p></p>

```text
1. Download the file named veggie_details_a_to_k_comma_opt_enclosed.csv.
2. Log in to Snowflake and open Catalog from the left navigation menu.
3. In Database Explorer, navigate to:

        GARDEN_PLANTS → VEGGIES → Tables → VEGETABLE_DETAILS

4. Open the VEGETABLE_DETAILS table and click Load Data.
5. In the Load Data into Table window, click Browse.
6. Select and upload the downloaded CSV file:

        veggie_details_a_to_k_comma_opt_enclosed.csv
```

```text
7.Confirm the following destination details:
     Database and Schema: GARDEN_PLANTS.VEGGIES
     Table: VEGETABLE_DETAILS
8.Click Next.
9.Under File format, select Delimited Files (CSV or TSV).
10.Click View options to display the CSV configuration settings.
11.For the Header option, select:

       First line contains header

Snowflake will now recognize the source columns as Plant Name and Rooting Depth instead of generic column names such as c1 and c2.
```

```text
12.Map the CSV columns to the destination table columns:
   Plant Name → PLANT_NAME
   Rooting Depth → ROOT_DEPTH_CODE
13.Verify the remaining file settings:
   Field delimiter: Comma
   Trim space: True
   Field optionally enclosed by: Double quotes
   Replace invalid characters: True
14.Confirm that no mapping errors are displayed.
15.Click Load.
16.Wait for the Successfully Loaded Data message. Snowflake should report that 21 rows were successfully inserted into the table.
17.Click Query Data.
```

```sql
SELECT *
FROM VEGETABLE_DETAILS
LIMIT 10;
```

##### 3. Loading Table Rows from a File (K to Z)

```text
1.Download the second file named:

veggie_details_k_to_z_pipe.csv

2.Open the file using a plain-text editor such as Notepad to examine its structure.
3.Notice that the values are separated using a pipe symbol (|), not commas.
4.navigate to: Catalog → GARDEN_PLANTS → VEGGIES → Tables → VEGETABLE_DETAILS
5.Open the VEGETABLE_DETAILS table.
6.Click Load Data.
7.In the Load Data into Table window, click Browse.
8.Select and upload:

   veggie_details_k_to_z_pipe.csv
9.Confirm the destination details:
Database and Schema: GARDEN_PLANTS.VEGGIES
Table: VEGETABLE_DETAILS
10.Click Next.

```

```text
11.Under File format, select: Delimited Files (CSV or TSV)
12.Configure the following file settings:
   Header: First line contains header
   Field delimiter: Vertical Bar
   Trim space: True
   Field optionally enclosed by: Double quotes
   Replace invalid characters: True
13.Confirm that Snowflake identifies the two source columns:
   Plant Name
   Rooting Depth
14.Map the source columns to the destination columns:
   Plant Name → PLANT_NAME
   Rooting Depth → ROOT_DEPTH_CODE
15.Verify the data preview and confirm that no column-mapping errors are displayed.
16.Click Load.
17.Wait for the Successfully Loaded Data confirmation. Snowflake should report that 21 rows were successfully inserted.
18.Click Query Data, or open a new worksheet.
```

```sql
SELECT COUNT(*)
FROM GARDEN_PLANTS.VEGGIES.VEGETABLE_DETAILS;
```

#### Expected output

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p><h2>Output</h2><p>After completing the lab successfully:</p><ul><li><p>The <code>GARDEN_PLANTS.VEGGIES.VEGETABLE_DETAILS</code> table is created.</p></li><li><p>The first file loads <strong>21 rows</strong>.</p></li><li><p>The second file loads <strong>21 rows</strong>.</p></li><li><p>The final table contains <strong>42 rows</strong>.</p></li><li><p>The following query returns <code>42</code>:</p></li></ul><p></p>

```sql
--Set your worksheet drop list role to ACCOUNTADMIN
--Set your worksheet drop list database and schema to the location of your GRADER function

-- DO NOT EDIT ANYTHING BELOW THIS LINE. THE CODE MUST BE RUN EXACTLY AS IT IS WRITTEN
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from (
 SELECT 'DWW06' as step
 ,( select count(*) 
   from GARDEN_PLANTS.INFORMATION_SCHEMA.TABLES 
   where table_name = 'VEGETABLE_DETAILS') as actual
 , 1 as expected
 ,'VEGETABLE_DETAILS Table' as description
); 
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1785346673034_DORA_06_f4xQ7wm34.webp)

### Module: Viewing Our Table Data

#### Explanation

<h2>Title</h2><p><strong>Viewing and Cleaning Table Data in Snowflake</strong></p><h2>Introduction</h2><p>Reviewing table data is an essential step in maintaining data quality. It helps identify duplicate, inaccurate, or unnecessary records so that the dataset remains reliable and ready for analysis.</p><h2>Explanation</h2><p>The <code>VEGETABLE_DETAILS</code> table is queried to review all the available records. During inspection, two entries for <code>Spinach</code> are identified.</p><p>The unwanted record is removed by applying conditions to both the plant name and root-depth code. Using both conditions ensures that only the specific <code>Spinach</code> record with the root-depth code <code>D</code> is deleted, rather than deleting every record for that plant.</p><p>After the deletion, the table should be queried again to confirm that the duplicate has been removed and the correct record remains.</p>

#### Flow

```json
[
  {
    "id": "4eb0abe77e",
    "label": "Open Lab Worksheet",
    "type": "start"
  },
  {
    "id": "b15b187a96",
    "label": "View VEGETABLE_DETAILS records",
    "type": "process"
  },
  {
    "id": "cf2b0546f7",
    "label": "Delete duplicate Record",
    "type": "io"
  },
  {
    "id": "b61da4dcad",
    "label": "Verify the Count",
    "type": "decision"
  },
  {
    "id": "96ae12d74c",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. View Your Vegetable Details Table

<p>This challenge lab does not include step-by-step details, but guidance for achieving several goals.</p><ul><li><p>View your data</p></li><li><p>Notice a plant name that appears twice in the data set</p></li><li><p>Find a way to get rid of it</p></li><li><p>View your data again</p></li></ul><p></p>

```sql
SELECT *
FROM GARDEN_PLANTS.VEGGIES.VEGETABLE_DETAILS;
-- in result tab go to chart [dont get surprised by two spinach entries]
```

```sql
DELETE FROM VEGETABLE_DETAILS
WHERE PLANT_NAME = 'Spinach'
  AND ROOT_DEPTH_CODE = 'D';
```

```sql
SELECT *
FROM GARDEN_PLANTS.VEGGIES.VEGETABLE_DETAILS;
```

```sql
SELECT COUNT(*)
FROM GARDEN_PLANTS.VEGGIES.VEGETABLE_DETAILS;
```

#### Expected output

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p><p>After completing the lab successfully:</p><ul><li><p>The table data is displayed for inspection.</p></li><li><p>The unwanted <code>Spinach</code> record with root-depth code <code>D</code> is deleted.</p></li><li><p>One valid <code>Spinach</code> record remains.</p></li><li><p>The <code>VEGETABLE_DETAILS</code> table contains <strong>41 rows</strong>.</p></li><li><p>The DORA grader for step <code>DWW07</code> returns a successful result when the actual row count matches the expected count of <code>41</code>.</p></li></ul><p></p>

```sql
--Set your worksheet drop list role to ACCOUNTADMIN
--Set your worksheet drop list database and schema to the location of your GRADER function

-- DO NOT EDIT ANYTHING BELOW THIS LINE. THE CODE MUST BE RUN EXACTLY AS IT IS WRITTEN
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from (
 SELECT 'DWW07' as step
 ,( select row_count 
   from GARDEN_PLANTS.INFORMATION_SCHEMA.TABLES 
   where table_name = 'VEGETABLE_DETAILS') as actual
 , 41 as expected
 , 'VEG_DETAILS row count' as description
); 
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1785346796031_DORA_07_56FtR2rJP.webp)

### Module: Snowflake Notebook

#### Explanation

<h2>Title</h2><p><strong>Creating and Using a Snowflake Notebook</strong></p><h2>Introduction</h2><p>Snowflake Notebooks provide an interactive workspace for organizing SQL commands, documenting analysis, testing variables, and viewing query results in one place. This lab introduces how notebook cells can be arranged and executed to manage database records in a structured workflow.</p>

#### Flow

```json
[
  {
    "id": "bdc4d1f0b2",
    "label": "Open Lab worksheet",
    "type": "start"
  },
  {
    "id": "bf1b613806",
    "label": "Set DB: Garden Plants & SCHEMA : Flowers & ROLE : SYSADMIN",
    "type": "process"
  },
  {
    "id": "37d78b8b52",
    "label": "Create Table FLOWER_DETAILS",
    "type": "process"
  },
  {
    "id": "1bab7bafdc",
    "label": "Create Snowflake Notebook",
    "type": "io"
  },
  {
    "id": "4e49e11580",
    "label": "Add MarkDown Cell",
    "type": "process"
  },
  {
    "id": "4b0910fc69",
    "label": "Add SQL CELL named 'insert_row'",
    "type": "process"
  },
  {
    "id": "4f0b816b3f",
    "label": "Add SQL CELL named 'check_the_table'",
    "type": "process"
  },
  {
    "id": "e946832cfb",
    "label": "Add SQL CELL named 'set_flower_name'",
    "type": "process"
  },
  {
    "id": "2489d0bbaf",
    "label": "Add SQL CELL named 'set_root_depth_code'",
    "type": "process"
  },
  {
    "id": "a2d5a5c952",
    "label": "Add SQL CELL named 'check_my_variables'",
    "type": "process"
  },
  {
    "id": "710cd534c5",
    "label": "replace the SQL of 'insert_row'",
    "type": "process"
  },
  {
    "id": "6284da3cf7",
    "label": "Arrange the cells in order",
    "type": "process"
  },
  {
    "id": "0edf6492de",
    "label": "Run the Sheet",
    "type": "io"
  },
  {
    "id": "bb011e4b0a",
    "label": "Change $FN, $RDC and RUN",
    "type": "io"
  },
  {
    "id": "0d6ea3788a",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. create flower_details table in flower schema

```sql
CREATE OR REPLACE TABLE GARDEN_PLANTS.FLOWERS.FLOWER_DETAILS
(
    PLANT_NAME VARCHAR(25),
    ROOT_DEPTH_CODE VARCHAR(1)
);
```

##### 2. Create a Snowflake Notebook

<ol><li><p>Open <strong>Projects</strong> from the Snowflake navigation menu.</p></li><li><p>Select <strong>Workspaces</strong>.</p></li><li><p>Click <strong>Add new</strong> and choose <strong>Notebook</strong>.</p></li><li><p>Enter a notebook name, such as <strong>Uncle Yers Root Depth Notebook.ipynb</strong> (dont get carried away by by double extention)</p></li><li><p>Open the notebook and click <strong>Connect</strong>.</p></li><li><p>Select <strong>Create new service</strong>.</p></li><li><p>Enter the service name:</p></li></ol><p>NOTEBOOK_SERVICE</p><p>8. Review the service configuration and click <strong>Create and connect</strong>.</p><p>after the services gets connected , delete the example cells <span style="color: rgb(0, 0, 0);">Repeat the process until ONLY one MARKDOWN CELL remains, or create a new Markdown cell:</span></p>

##### 3. Add Cells to the Notebook

<ol><li><p><strong>Add a SQL Cell &amp; Name It "insert_row"</strong></p></li></ol><p>2. <strong>Place an Insert Statement into Your Notebook Cell</strong></p><p>3. after pasting run the cell.</p>

```sql
insert into garden_plants.flowers.flower_details
select 'Petunia','M';
```

##### 4. Create a New Cell & Fill It with a Select *

<ul><li><p>Create another SQL Cell</p></li><li><p>Name it "check_the_table"</p></li><li><p>Write a SELECT * statement on the flower_details table</p></li><li><p>Run the cell</p></li></ul><p></p>

```sql
select * from garden_plants.flowers.flower_details;
```

##### 5. Create Three More Cells and Reorder the Cells

<ul><li><p>Create 3 More SQL Cells</p></li><li><p>Name one "set_flower_name" (empty for now)</p></li><li><p>Name another "set_root_depth_code" (empty for now)</p></li><li><p>Name the 3rd cell "check_my_variables" (empty for now)</p></li><li><p>Rearrange the cells using the methods shown here:</p></li></ul><p></p>

```sql
SET rdc = 'S';
```

```sql
SET fn = 'Lilac';
```

```sql
select $fn, $rdc;
```

```sql
INSERT INTO GARDEN_PLANTS.FLOWERS.FLOWER_DETAILS
SELECT $fn, $rdc;
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785254070330_re-arrange_order_for_sql_cells_T1eaUofsi.webp)

##### 6. Use Your Notebook to Create 3 Additional Rows in the Flower Detail Table

<ul><li><p>A Sunflower should have deep roots.</p></li><li><p>Lavender can have shallow roots.</p></li><li><p>A Tulip has a bulb, not roots, but we'll say they need medium root depth.</p></li></ul><p></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785254633165_sis_form_5_rows_c2qkwIcmF.webp)

#### Expected output

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p><p>After completing the lab successfully:</p><ul><li><p>A Snowflake Notebook is created and connected.</p></li><li><p>The <code>FLOWER_DETAILS</code> table contains the following records:</p></li></ul><table style="min-width: 50px;"><colgroup><col style="min-width: 25px;"><col style="min-width: 25px;"></colgroup><tbody><tr><th colspan="1" rowspan="1"><p>Plant name</p></th><th colspan="1" rowspan="1"><p>Root-depth code</p></th></tr><tr><td colspan="1" rowspan="1"><p>Petunia</p></td><td colspan="1" rowspan="1"><p>M</p></td></tr><tr><td colspan="1" rowspan="1"><p>Lilac</p></td><td colspan="1" rowspan="1"><p>S</p></td></tr><tr><td colspan="1" rowspan="1"><p>Sunflower</p></td><td colspan="1" rowspan="1"><p>D</p></td></tr><tr><td colspan="1" rowspan="1"><p>Lavender</p></td><td colspan="1" rowspan="1"><p>S</p></td></tr><tr><td colspan="1" rowspan="1"><p>Tulip</p></td><td colspan="1" rowspan="1"><p>M</p></td></tr></tbody></table><p></p>

```sql
USE ROLE ACCOUNTADMIN;
USE DATABASE UTIL_DB;
USE SCHEMA PUBLIC;

SELECT GRADER(
    step,
    (actual = expected),
    actual,
    expected,
    description
) AS graded_results
FROM (
    SELECT 'DWW08' AS step,
    (
        SELECT IFF(COUNT(*) = 0, 0, COUNT(*)/COUNT(*))
        FROM SNOWFLAKE.ACCOUNT_USAGE.ACCESS_HISTORY
        WHERE DIRECT_OBJECTS_ACCESSED::VARCHAR ILIKE '%Uncle Yer%'
    ) AS actual,
    1 AS expected,
    'Notebook success!' AS description
);
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1785346986323_DORA_08_7C-t0XfnD.webp)

### Module: StreamLit Application (Snowflake SIS)

#### Explanation

<h2>Title</h2><p><strong>Building a Streamlit Data-Entry Application in Snowflake</strong></p><h2>Introduction</h2><p>Streamlit in Snowflake allows users to build interactive applications directly within the Snowflake environment. This lab introduces how a simple data-entry form can collect user input and store it in a Snowflake table, connecting an application interface with database operations.</p><p></p><h2>Explanation</h2><p>A <code>FRUIT_DETAILS</code> table is created in the <code>GARDEN_PLANTS.FRUITS</code> schema to store fruit names and their corresponding root-depth codes.</p><p>A Streamlit in Snowflake application is then created using the same database and schema. The application contains:</p><ul><li><p>A text field for entering the fruit name</p></li><li><p>A selection box for choosing the root-depth code</p></li><li><p>A Submit button for inserting the entered values into the table</p></li></ul><p>Users submit several fruit records through the application and verify that the entries appear in the table’s data preview.</p>

#### Flow

```json
[
  {
    "id": "0d0d2a5076",
    "label": "Goto Lab Worksheet",
    "type": "process"
  },
  {
    "id": "c1dc3ac958",
    "label": "Create Fruit Details Table",
    "type": "process"
  },
  {
    "id": "084119dd67",
    "label": "Goto Workspace",
    "type": "start"
  },
  {
    "id": "0e688b34d5",
    "label": "Create StreamLit APP",
    "type": "process"
  },
  {
    "id": "375e9511f1",
    "label": "Replace Default Code ",
    "type": "process"
  },
  {
    "id": "420e00e02e",
    "label": "Run the APP",
    "type": "io"
  },
  {
    "id": "8e933b4983",
    "label": "Add Form Fields",
    "type": "process"
  },
  {
    "id": "962290e30b",
    "label": "Add Submit & DB logic",
    "type": "process"
  },
  {
    "id": "de1714bc64",
    "label": "Add 4-5 Fruits",
    "type": "io"
  },
  {
    "id": "d804f45165",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Create a SiS Form

<p><strong>Create a Fruit Details Table - Model it After the Other 2 Details Tables</strong></p>

```sql
CREATE OR REPLACE TABLE GARDEN_PLANTS.FRUITS.FRUIT_DETAILS
(
    PLANT_NAME VARCHAR(25),
    ROOT_DEPTH_CODE VARCHAR(1)
);
```

##### 2. Create a Streamlit-in-Snowflake Data Entry Form

<ol><li><p>Open Snowflake and select Projects from the left-side navigation menu.</p></li><li><p>Choose Streamlit from the Projects menu.</p></li><li><p>Click + Streamlit App.</p></li><li><p>Enter the app title as <span style="color: rgb(153, 0, 255);">Uncle Yer's Root Depth Entry Form</span></p></li><li><p>Select GARDEN_PLANTS as the database and FRUITS as the schema.</p></li><li><p>Select COMPUTE_WH as the app warehouse.</p></li><li><p>Click Create.</p></li></ol><p></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785255112387_Create_a_Streamlit-in-Snowflake_Data_Entry_Form_PPixMljZp.webp)

##### 3. after creating ,edit the steamlit app code

<p><span style="color: rgb(0, 0, 0);">On the code side of the screen, delete all code from line 18 to the end. Then click 'Run" in the upper left corner.</span></p>

```python
import streamlit as st
import os

# Application heading and instructions
st.title("🍎 Uncle Yer's Fruit Details 🍎")
st.write("Enter the fruit name and root-depth code below.")

# DB Session
conn = st.connection(
    "snowflake",
    ttl=os.getenv("SNOWFLAKE_CONNECTION_TTL")
)
session = conn.session()

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785255664779_first_pic_of_streamlit_app_oeIejHMCp.webp)

##### 4. Edit the Form Title & Instruction Line

```python
st.text_input('Fruit Name:')
st.selectbox('Root Depth:', ('S','M','D'))
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785256192095_add_input_fields_in_stream_lit_app_qZX9AUs4j.webp)

##### 5. add submit button and make entries

<p>Values submission logic</p>

```python
fn = st.text_input('Fruit Name:')
rdc = st.selectbox('Root Depth:', ('S','M','D'))

if st.button('Submit'):
   sql_insert = 'insert into garden_plants.fruits.fruit_details select \''+fn+'\',\''+rdc+'\''
   result = session.sql(sql_insert)
   st.write(result)
```

##### 6. Add multiple Records

<p>make sure to see multiple entries in data preview</p>

#### Expected output

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p><h2>Output</h2><p>After completing the lab successfully:</p><ul><li><p>The <code>GARDEN_PLANTS.FRUITS.FRUIT_DETAILS</code> table is created.</p></li><li><p>The Streamlit application displays a fruit-name field and root-depth selection box.</p></li><li><p>Clicking <strong>Submit</strong> inserts a new record into the table.</p></li><li><p>Multiple submitted records appear in the table preview.</p></li><li><p>The DORA grader for step <code>DWW09</code> returns a successful result when the account’s query history confirms that a Streamlit application in <code>GARDEN_PLANTS.FRUITS</code> has been executed.</p></li></ul><p></p>

```sql
--Set your worksheet drop list role to ACCOUNTADMIN
--Set your worksheet drop list database and schema to the location of your GRADER function

-- DO NOT EDIT ANYTHING BELOW THIS LINE. THE CODE MUST BE RUN EXACTLY AS IT IS WRITTEN
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from (
 SELECT 'DWW09' as step
 ,( select iff(count(*)=0, 0, count(*)/count(*)) 
    from snowflake.account_usage.query_history
    where query_text like 'execute streamlit "GARDEN_PLANTS"."FRUITS".%'
   ) as actual
 , 1 as expected
 ,'SiS App Works' as description
); 
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1785348606365_DORA_09_gucYowYer.webp)

### Module: Data Staging

#### Flow

```json
[
  {
    "id": "a0728adc07",
    "label": "Goto UTIL_DB > PUBLIC SCHEMA",
    "type": "start"
  },
  {
    "id": "c35b4cca86",
    "label": "Create 'my_internal_stage' STAGE",
    "type": "process"
  },
  {
    "id": "3e38584cbe",
    "label": "Verify Stage",
    "type": "decision"
  },
  {
    "id": "b1bb0ca186",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Create a Snowflake Stage Object

<ol><li><p>Open the UTIL_DB database and select the PUBLIC schema.</p></li><li><p>Click Create.</p></li><li><p>Select Stage and choose Snowflake Managed.</p></li><li><p>Enter the stage name as my_internal_stage.</p></li><li><p>Confirm that UTIL_DB.PUBLIC is selected as the stage location.</p></li><li><p>Enter the comment as a place to hold files before loading them.</p></li><li><p>Enable the Directory Table option.</p></li><li><p>Select Server-side encryption.</p></li><li><p>Click Create.</p></li></ol><p></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785257458597_Create_a_Snowflake_Stage_Object_Cl8_A3iyn.webp)

#### Expected output

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p>

```sql
--Set your worksheet drop list role to ACCOUNTADMIN
--Set your worksheet drop list database and schema to the location of your GRADER function

-- DO NOT EDIT ANYTHING BELOW THIS LINE. THE CODE MUST BE RUN EXACTLY AS IT IS WRITTEN
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from (
 SELECT 'DWW10' as step
  ,( 
    select count(*) 
    from UTIL_DB.INFORMATION_SCHEMA.stages
    where stage_name='MY_INTERNAL_STAGE'
    ) as actual
  , 1 as expected
  , 'Internal stage created' as description
 ); 
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1785348715620_DORA_10_pGk3I_v9F.webp)

## Lab: Data Staging

### Module: Challenge Lab - DIY (Data Staging)

#### Explanation

<h2>Title</h2><p><strong>Challenge Lab: Loading Plant Height Data into Snowflake</strong></p><h2>Introduction</h2><p>This challenge lab allows learners to apply their knowledge of Snowflake data staging independently. It focuses on selecting appropriate table structures and file-format settings so that source data can be loaded accurately and validated using a DORA check.</p>

#### Overview

<p><strong>Required Files :</strong></p><p></p><p>File 1 (Git):</p><p><a target="_blank" rel="noopener noreferrer nofollow" href="https://github.com/atomcollectdsu-crypto/Snowflake-DWW-labfiles/blob/main/veg_plant_height.csv"><span style="color: rgb(255, 255, 255);"><mark data-color="#9900ff" style="background-color: rgb(153, 0, 255); color: inherit;">veg_plant_height.csv</mark></span></a></p>

#### Flow

```json
[
  {
    "id": "b96b87d817",
    "label": "Download .csv File",
    "type": "start"
  },
  {
    "id": "7f85eac21d",
    "label": "Load file to 'MY_INTERNAL_STAGE' Staging",
    "type": "io"
  },
  {
    "id": "bfe828143e",
    "label": "Create 'VEGETABLE_DETAILS_PLANT_HEIGHT' Table",
    "type": "process"
  },
  {
    "id": "39fa18c545",
    "label": "Create File Format",
    "type": "process"
  },
  {
    "id": "59dee4d852",
    "label": "Copy Data from Staging to Table",
    "type": "io"
  },
  {
    "id": "ac51f2a5f1",
    "label": "Run DORA ",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Download the File

<p><span style="color: rgb(0, 0, 0);">Download:</span></p><p><span style="color: rgb(0, 0, 0);">veg_plant_height.csv</span></p><p><span style="color: rgb(0, 0, 0);">Do <strong>not</strong> edit the file.</span></p><p><br></p>

```text
Open the File
1.Open it using a text editor (Not Excel).
2.The header row will look similar to:
3.PLANT_NAME,ROOT_DEPTH_CODE,PLANT_HEIGHT,UNIT_OF_MEASURE
        Note: Use the actual header names from your CSV file if they differ.

```

##### 2. Create the Table

<p><span style="color: rgb(0, 0, 0);">Replace the column names below with the exact names from your CSV header if necessary.</span></p>

```sql
CREATE OR REPLACE TABLE GARDEN_PLANTS.VEGGIES.VEGETABLE_DETAILS_PLANT_HEIGHT
(
    PLANT_NAME VARCHAR(50),
    ROOT_DEPTH_CODE VARCHAR(5),
    PLANT_HEIGHT NUMBER,
    UNIT_OF_MEASURE VARCHAR(20)
);
```

```text
Navigate to
Catalog→ Databases → UTIL_DB → PUBLIC → MY_INTERNAL_STAGE
                   Click + Files
                 Browse and select
1. veg_plant_height.csv
2. Click Upload.
3. Verify the file appears.

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785349010531_VEGETABLE_DETAILS_PLANT_HEIGHT_-_Challenge_Lab_-_DIY__Data_Staging__ydKMgjL8L.webp)

##### 3. Choose the Correct File Format

<p><span style="color: rgb(0, 0, 0);">Use the existing file format created earlier: COMMASEP_DBLQUOT_ONEHEADROW</span></p><p><span style="color: rgb(0, 0, 0);">because</span></p><ul><li><p><span style="color: rgb(0, 0, 0);">CSV file</span></p></li><li><p><span style="color: rgb(0, 0, 0);">Comma separated</span></p></li><li><p><span style="color: rgb(0, 0, 0);">One header row</span></p></li><li><p><span style="color: rgb(0, 0, 0);">Double quotes around text (if present)<br></span></p></li></ul><p></p>

```sql
CREATE OR REPLACE FILE FORMAT
    GARDEN_PLANTS.VEGGIES.COMMASEP_DBLQUOT_ONEHEADROW
    TYPE = 'CSV'
    FIELD_DELIMITER = ','
    SKIP_HEADER = 1
    FIELD_OPTIONALLY_ENCLOSED_BY = '"';

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785349126929_Challenge_Lab_-_DIY__Data_Staging__-_FF_VI465r8cD.webp)

##### 4. Load the File

```sql
COPY INTO GARDEN_PLANTS.VEGGIES.VEGETABLE_DETAILS_PLANT_HEIGHT
FROM @UTIL_DB.PUBLIC.MY_INTERNAL_STAGE
FILES = ('veg_plant_height.csv')
FILE_FORMAT = (
    FORMAT_NAME =
        GARDEN_PLANTS.VEGGIES.COMMASEP_DBLQUOT_ONEHEADROW
);

```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785349218403_Challenge_Lab_-_DIY__Data_Staging__-_LOAD_FILE_ereZZxVDE.webp)

#### Expected output

<h2>Output</h2><p>After completing the lab successfully:</p><ul><li><p>The <code>VEGETABLE_DETAILS_PLANT_HEIGHT</code> table is created.</p></li><li><p>The plant-height data is loaded from the staged CSV file.</p></li><li><p>The table contains <strong>41 records</strong>.</p></li><li><p>The DORA grader for step <code>DWW12</code> returns a successful result because the actual row count matches the expected row count of <code>41</code>.</p></li></ul><p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p><p></p>

```sql
--Set your worksheet drop list role to ACCOUNTADMIN
--Set your worksheet drop list database and schema to the location of your GRADER function

-- DO NOT EDIT ANYTHING BELOW THIS LINE. THE CODE MUST BE RUN EXACTLY AS IT IS WRITTEN
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from (  
      SELECT 'DWW12' as step 
      ,( select row_count 
        from GARDEN_PLANTS.INFORMATION_SCHEMA.TABLES 
        where table_name = 'VEGETABLE_DETAILS_PLANT_HEIGHT') as actual 
      , 41 as expected 
      , 'Veg Detail Plant Height Count' as description   
); 
```

![](https://ik.imagekit.io/atominc/labdocs/modules/1785349444499_DORA_12_rxAaEgA2n.webp)

### Module: Staging .txt File (CSV DATA)

#### Explanation

<p><strong>Data Staging in Snowflake</strong></p><h2>Introduction</h2><p>Data staging is an important part of the data-ingestion process. It provides a temporary location where source files can be stored and prepared before their contents are transferred into Snowflake tables. This lab helps learners understand how Snowflake stages, file formats, and loading operations work together to import external data accurately and efficiently.</p><h2>Explanation</h2><p>In this lab, a pipe-delimited text file is placed in a Snowflake internal stage. A suitable table and file format are then created to interpret the structure of the file correctly. The staged data is loaded into the destination table using the <code>COPY INTO</code> command.</p><p>The file format tells Snowflake that the pipe symbol <code>|</code> separates the columns and that the first row contains a header that should not be loaded. The completed table stores vegetable names along with their corresponding soil-type values.</p>

#### Overview

<p><strong>Required Files :</strong></p><p></p><p>File 1 (Git):</p><p><a target="_blank" rel="noopener noreferrer nofollow" href="https://github.com/atomcollectdsu-crypto/Snowflake-DWW-labfiles/blob/main/VEG_NAME_TO_SOIL_TYPE_PIPE.txt"><span style="color: rgb(255, 255, 255);"><mark data-color="#9900ff" style="background-color: rgb(153, 0, 255); color: inherit;">VEG_NAME_TO_SOIL_TYPE_PIPE.txt</mark></span></a></p><p></p>

#### Flow

```json
[
  {
    "id": "0e642a964a",
    "label": "Download .txt File",
    "type": "start"
  },
  {
    "id": "6427490a9a",
    "label": "Load .txt a File into Your Stage",
    "type": "io"
  },
  {
    "id": "a937343eec",
    "label": "Create a Table for Soil Types Table",
    "type": "process"
  },
  {
    "id": "161e54072a",
    "label": "Create File Format",
    "type": "process"
  },
  {
    "id": "c98d08bdf9",
    "label": "Copy Data to Table",
    "type": "io"
  },
  {
    "id": "581df6b2df",
    "label": "Verify Records",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Load a File into Your Stage

<p><strong>Download a File</strong></p><p><strong>&amp; Upload It To Your Stage</strong></p>

```text
1.Download the file named VEG_NAME_TO_SOIL_TYPE_PIPE.txt.
2.Open the UTIL_DB database and select the PUBLIC schema.
3.Open the MY_INTERNAL_STAGE internal stage.
    Click + Files.
4.In the Upload Your Files window, click Browse.
5.Select the VEG_NAME_TO_SOIL_TYPE_PIPE.txt file from your computer.
6.Confirm that the selected location is UTIL_DB.PUBLIC.MY_INTERNAL_STAGE.
7.Click Upload.
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785258527314_Load_a_File_into_Your_Stage_5n9jFalHS.webp)

##### 2. Create a Table for Soil Types

<p><span style="color: rgb(0, 0, 0);">Make sure you create it in the GARDEN_PLANTS database, in the VEGGIES schema.</span></p>

```sql
CREATE OR REPLACE TABLE garden_plants.veggies.vegetable_details_soil_type
( plant_name varchar(25)
 ,soil_type number(1,0)
);
```

```sql
CREATE OR REPLACE FILE FORMAT garden_plants.veggies.PIPECOLSEP_ONEHEADROW 
    type = 'CSV'--csv is used for any flat file (tsv, pipe-separated, etc)
    field_delimiter = '|' --pipes as column separators
    skip_header = 1 --one header row to skip;
```

```sql
COPY INTO GARDEN_PLANTS.VEGGIES.VEGETABLE_DETAILS_SOIL_TYPE
FROM @UTIL_DB.PUBLIC.MY_INTERNAL_STAGE
FILES = ('VEG_NAME_TO_SOIL_TYPE_PIPE.txt')
FILE_FORMAT = (
    FORMAT_NAME = GARDEN_PLANTS.VEGGIES.PIPECOLSEP_ONEHEADROW
);
```

##### 3. Dora check

<h2><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></h2><p></p>

```sql
--Set your worksheet drop list role to ACCOUNTADMIN
--Set your worksheet drop list database and schema to the location of your GRADER function

-- DO NOT EDIT ANYTHING BELOW THIS LINE. THE CODE MUST BE RUN EXACTLY AS IT IS WRITTEN
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from (
  SELECT 'DWW11' as step
  ,( select row_count 
    from GARDEN_PLANTS.INFORMATION_SCHEMA.TABLES 
    where table_name = 'VEGETABLE_DETAILS_SOIL_TYPE') as actual
  , 42 as expected
  , 'Veg Det Soil Type Count' as description
 ); 
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785346424260_DORA11_fPnIhQPqV.webp)

#### Expected output

<p>After completing the lab successfully:</p><ol><li><p>The <code>VEGETABLE_DETAILS_SOIL_TYPE</code> table is created in the <code>GARDEN_PLANTS.VEGGIES</code> schema.</p></li><li><p>The staged file is loaded into the table.</p></li><li><p>The table contains <strong>42 records</strong>.</p></li><li><p>The DORA check for step <code>DWW11</code> returns a successful result because the actual row count matches the expected count of <code>42</code>.</p></li></ol><p></p>

### Module: Staging .tsv File

#### Explanation

<h2>Title</h2><p><strong>Querying and Loading a Staged File in Snowflake</strong></p><h2>Introduction</h2><p>Before loading data into a Snowflake table, it is useful to examine the source file and confirm that Snowflake interprets its columns correctly. This lab introduces the process of validating staged data and transferring it into a structured lookup table for further use.</p>

#### Overview

<p><strong>Required Files :</strong></p><p></p><p>File 1 (Git):</p><p><a target="_blank" rel="noopener noreferrer nofollow" href="https://github.com/atomcollectdsu-crypto/Snowflake-DWW-labfiles/blob/main/LU_SOIL_TYPE.tsv"><span style="color: rgb(255, 255, 255);"><mark data-color="#9900ff" style="background-color: rgb(153, 0, 255); color: inherit;">LU_SOIL_TYPE.tsv</mark></span></a></p>

#### Flow

```json
[
  {
    "id": "5b44170b9b",
    "label": "Download .tsv File",
    "type": "start"
  },
  {
    "id": "8252cbfe29",
    "label": "Load .tsv a File into Your Stage",
    "type": "io"
  },
  {
    "id": "11c8b29222",
    "label": "Create a Table 'LU_SOIL_TYPE'",
    "type": "process"
  },
  {
    "id": "14dd2b6475",
    "label": "Create File Format",
    "type": "process"
  },
  {
    "id": "74f3eff2fd",
    "label": "Copy Data to Table",
    "type": "io"
  },
  {
    "id": "c34eb9564b",
    "label": "Verify Records",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Query a File Before You Load It

<ul><li><p>Download the file named LU_SOIL_TYPE.tsv.</p></li><li><p>Open the UTIL_DB.PUBLIC.MY_INTERNAL_STAGE internal stage.</p></li><li><p>Click + Files and upload the LU_SOIL_TYPE.tsv file.</p></li><li><p>Open a Snowflake SQL worksheet.</p></li><li><p>Run the following command to create a comma-separated file format:</p></li></ul><p></p>

```sql
CREATE OR REPLACE FILE FORMAT GARDEN_PLANTS.VEGGIES.L9_CHALLENGE_FF
 TYPE='CSV'
 FIELD_DELIMITER='\t'
 SKIP_HEADER=1;
```

```sql
CREATE OR REPLACE TABLE GARDEN_PLANTS.VEGGIES.LU_SOIL_TYPE(
 SOIL_TYPE_ID NUMBER,
 SOIL_TYPE VARCHAR(15),
 SOIL_DESCRIPTION VARCHAR(75)
 );

```

```sql
COPY INTO GARDEN_PLANTS.VEGGIES.LU_SOIL_TYPE
 FROM @util_db.public.my_internal_stage
 FILES=('LU_SOIL_TYPE.tsv')
 FILE_FORMAT=(FORMAT_NAME=GARDEN_PLANTS.VEGGIES.L9_CHALLENGE_FF);

```

#### Expected output

<p>After successful completion:</p><ul><li><p>The staged file preview displays three columns.</p></li><li><p>The <code>LU_SOIL_TYPE</code> lookup table is created.</p></li><li><p>The soil-type records are loaded into the table.</p></li><li><p>The <code>COPY INTO</code> command displays the file-loading status and the number of rows loaded.</p></li></ul><p></p>

### Module: DORA challenge

#### Explanation

<p>Lab Checks for DORA 13 &amp; DORA 14</p>

#### Flow

```json
[
  {
    "id": "3805ed749c",
    "label": "Goto DORA Worksheet",
    "type": "start"
  },
  {
    "id": "fc4c9c3fe1",
    "label": "Run DORA 13",
    "type": "io"
  },
  {
    "id": "a9d4a02339",
    "label": "Run DORA 14",
    "type": "io"
  },
  {
    "id": "d069d0e17f",
    "label": "Verify Output",
    "type": "end"
  }
]
```

#### Procedure

##### 1. DORA 13

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p>

```sql
--Set your worksheet drop list role to ACCOUNTADMIN
--Set your worksheet drop list database and schema to the location of your GRADER function

-- DO NOT EDIT ANYTHING BELOW THIS LINE. THE CODE MUST BE RUN EXACTLY AS IT IS WRITTEN
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from (  
     SELECT 'DWW13' as step 
     ,( select row_count 
       from GARDEN_PLANTS.INFORMATION_SCHEMA.TABLES 
       where table_name = 'LU_SOIL_TYPE') as actual 
     , 8 as expected 
     ,'Soil Type Look Up Table' as description   
); 
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785350082523_DORA_13_axd9bXpKA.webp)

##### 2. DORA 14

<p><span style="color: rgb(255, 255, 255);"><strong><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></strong></span></p>

```sql
-- Set your worksheet drop lists
-- DO NOT EDIT THE CODE 
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from ( 
     SELECT 'DWW14' as step 
     ,( select count(*) 
       from GARDEN_PLANTS.INFORMATION_SCHEMA.FILE_FORMATS 
       where FILE_FORMAT_NAME='L9_CHALLENGE_FF' 
       and FIELD_DELIMITER = '\t') as actual 
     , 1 as expected 
     ,'Challenge File Format Created' as description  
); 
```

![](https://ik.imagekit.io/atominc/labdocs/steps/1785350164261_DORA_14_cOoYKxVzn.webp)

#### Expected output

<p>Run DORA 13 &amp; Verify Output</p><p>Run DORA 14 &amp; Verify Output</p><p></p>

### Module: REAL WORLD SCENARIO - I

#### Explanation

<p><span style="color: rgb(0, 0, 0);"><strong>Sequences and Relationships</strong></span></p>

#### Flow

```json
[
  {
    "id": "bbe261a50c",
    "label": "Goto Catalog > Databases",
    "type": "start"
  },
  {
    "id": "4f89f0e377",
    "label": "Create 'LIBRARY_CARD_CATALOG' DB",
    "type": "process"
  },
  {
    "id": "ace7a687b2",
    "label": "Create 'BOOK' Table & Insert Data",
    "type": "process"
  },
  {
    "id": "0bba0af1d9",
    "label": "Create 'AUTHOR' Table",
    "type": "process"
  },
  {
    "id": "ff6be847d0",
    "label": "Insert values to 'AUTHOR'",
    "type": "io"
  },
  {
    "id": "e751c8bf78",
    "label": "Create SEQUENCE ",
    "type": "process"
  },
  {
    "id": "cd3ffd3487",
    "label": "Insert more values to 'AUTHOR'",
    "type": "io"
  },
  {
    "id": "0d238bfc66",
    "label": "Create 'BOOK_TO_AUTHOR' Table ",
    "type": "process"
  },
  {
    "id": "525f78a866",
    "label": "Insert values 'BOOK_TO_AUTHOR' (Relationship)",
    "type": "io"
  },
  {
    "id": "139c0bb92a",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Library Card Catalog DB

<p>Create new Database 'LIBRARY_CARD_CATALOG' FOR LIBRARY</p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785359022369_REAL_WORLD_SCENARIO_-_1_-_DB_N9xy9otsm.webp)

##### 2. Create BOOK , Author Table and thier relations

![](https://ik.imagekit.io/atominc/labdocs/steps/1785359120757_REAL_WORLD_SCENARIO_-_1_-_Book_JjyocBgvC.webp)

##### 3. Create AUTHOR Table & Insert Authors Data

<p></p>

![](https://ik.imagekit.io/atominc/labdocs/steps/1785359236512_REAL_WORLD_SCENARIO_-_1_-_Author_pgE10F77H.webp)

##### 4. Create Sequence

![](https://ik.imagekit.io/atominc/labdocs/steps/1785359313669_REAL_WORLD_SCENARIO_-_1_-_SEQ_mgz1cHJ_-.webp)

##### 5. Insert Remaining Authors

![](https://ik.imagekit.io/atominc/labdocs/steps/1785359384738_REAL_WORLD_SCENARIO_-_1_-_SEQ_-REC_lC6nxvDBh.webp)

##### 6. Create Relationship Table

![](https://ik.imagekit.io/atominc/labdocs/steps/1785359523214_REAL_WORLD_SCENARIO_-_1_-_REL_9ygGPS9Ap.webp)

#### Expected output

<p><span style="color: rgb(255, 255, 255);"><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></span></p>

```sql
-- Set your worksheet drop lists
-- DO NOT EDIT THE CODE 
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from (  
     SELECT 'DWW15' as step 
     ,( select count(*) 
      from LIBRARY_CARD_CATALOG.PUBLIC.Book_to_Author ba 
      join LIBRARY_CARD_CATALOG.PUBLIC.author a 
      on ba.author_uid = a.author_uid 
      join LIBRARY_CARD_CATALOG.PUBLIC.book b 
      on b.book_uid=ba.book_uid) as actual 
     , 6 as expected 
     , '3NF DB was Created.' as description  
);

```

![](https://ik.imagekit.io/atominc/labdocs/modules/1785359660752_DORA_15_fiiCuvIfx.webp)

### Module: REAL WORLD SCENARIO - II

#### Explanation

<p><span style="color: rgb(8, 105, 130);"><strong>Explanation</strong></span></p><p>Create JSON Table &amp; File Format, and Load the File</p>

#### Overview

<p><strong>Required Files :</strong></p><p></p><p>File 1 (Git):</p><p><a target="_blank" rel="noopener noreferrer nofollow" href="https://github.com/atomcollectdsu-crypto/Snowflake-DWW-labfiles/blob/main/author_with_header.json"><span style="color: rgb(255, 255, 255);"><mark data-color="#9900ff" style="background-color: rgb(153, 0, 255); color: inherit;">author_with_header.json</mark></span></a></p>

#### Flow

```json
[
  {
    "id": "89c7f59b4b",
    "label": "Download .json File",
    "type": "start"
  },
  {
    "id": "9feae06f09",
    "label": "Upload .json file to Internal Staging",
    "type": "io"
  },
  {
    "id": "684e561a11",
    "label": "Create 'AUTHOR_INGEST_JSON' Table",
    "type": "process"
  },
  {
    "id": "25d61e9088",
    "label": "Create 'JSON_FILE_FORMAT' File Format",
    "type": "process"
  },
  {
    "id": "7ebccb91c9",
    "label": "Preview .json File Records",
    "type": "process"
  },
  {
    "id": "8830cedc0b",
    "label": "Copy data to 'AUTHOR_INGEST_JSON' Table",
    "type": "io"
  },
  {
    "id": "f27f53fa7c",
    "label": "Validate the loaded rows",
    "type": "decision"
  },
  {
    "id": "1fb5ab3918",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Download the file named "author_with_header.json"

<p></p><p><span style="color: rgb(0, 0, 0);">Download the .json file </span>and it should be in the stage UTIL_DB.PUBLIC.MY_INTERNAL_STAGE.</p><p>After downloading , view the file and view the data inside</p>

```text
USE ROLE SYSADMIN;
LIST @UTIL_DB.PUBLIC.MY_INTERNAL_STAGE;
```

```sql
USE ROLE SYSADMIN;
USE DATABASE LIBRARY_CARD_CATALOG;
USE SCHEMA PUBLIC;

CREATE OR REPLACE TABLE AUTHOR_INGEST_JSON
(
  RAW_AUTHOR VARIANT
);
```

```sql
CREATE OR REPLACE FILE FORMAT LIBRARY_CARD_CATALOG.PUBLIC.JSON_FILE_FORMAT
  TYPE = 'JSON'
  COMPRESSION = 'AUTO'
  ENABLE_OCTAL = FALSE
  ALLOW_DUPLICATE = FALSE
  STRIP_OUTER_ARRAY = TRUE
  STRIP_NULL_VALUES = FALSE
  IGNORE_UTF8_ERRORS = FALSE;
```

```sql
SELECT $1
FROM @UTIL_DB.PUBLIC.MY_INTERNAL_STAGE/author_with_header.json
  (FILE_FORMAT => LIBRARY_CARD_CATALOG.PUBLIC.JSON_FILE_FORMAT);
```

##### 2. Load the JSON file

<p>Expected:</p><p>The COPY result should show LOADED, with six rows parsed and six rows loaded.</p>

```sql
COPY INTO LIBRARY_CARD_CATALOG.PUBLIC.AUTHOR_INGEST_JSON
FROM @UTIL_DB.PUBLIC.MY_INTERNAL_STAGE/author_with_header.json
FILE_FORMAT = (FORMAT_NAME = LIBRARY_CARD_CATALOG.PUBLIC.JSON_FILE_FORMAT);
```

##### 3. Validate the loaded rows

```sql
SELECT COUNT(*) AS ROW_COUNT
FROM LIBRARY_CARD_CATALOG.PUBLIC.AUTHOR_INGEST_JSON;

SELECT RAW_AUTHOR
FROM LIBRARY_CARD_CATALOG.PUBLIC.AUTHOR_INGEST_JSON;

```

#### Expected output

<p><span style="color: rgb(255, 255, 255);"><mark data-color="#ff0000" style="background-color: rgb(255, 0, 0); color: inherit;">NEVER EDIT DORA CODE TO GET A GREEN CHECK. EDIT YOUR LAB WORK.</mark></span></p>

```sql
-- Set your worksheet drop lists. DO NOT EDIT THE DORA CODE.
select GRADER(step, (actual = expected), actual, expected, description) as graded_results from
(
  SELECT 'DWW16' as step
  ,( select row_count 
    from LIBRARY_CARD_CATALOG.INFORMATION_SCHEMA.TABLES 
    where table_name = 'AUTHOR_INGEST_JSON') as actual
  ,6 as expected
  ,'Check number of rows' as description
 );
```

### Module: REAL WORLD SCENARIO - III

#### Explanation

<p>Introduction</p><p>This lab focuses on loading nested book-and-author JSON data into Snowflake.</p><p>The nested JSON objects are stored in a VARIANT column, and the FLATTEN function is used to convert the nested authors array into queryable rows.</p>

#### Overview

<p><strong>Required Files :</strong></p><p></p><p>File 1 (Git):</p><p><a target="_blank" rel="noopener noreferrer nofollow" href="https://github.com/atomcollectdsu-crypto/Snowflake-DWW-labfiles/blob/main/json_book_author_nested.txt"><span style="color: rgb(255, 255, 255);"><mark data-color="#9900ff" style="background-color: rgb(153, 0, 255); color: inherit;">json_book_author_nested.txt</mark></span></a></p>

#### Flow

```json
[
  {
    "id": "d5c8039ae3",
    "label": "Goto Lab Worksheet",
    "type": "start"
  },
  {
    "id": "76691ba85f",
    "label": "Confirm the JSON file format",
    "type": "process"
  },
  {
    "id": "bb9e43f31a",
    "label": "Download the JSON Data File for this Lab",
    "type": "process"
  },
  {
    "id": "15d809b9e1",
    "label": "Load the nested JSON",
    "type": "process"
  },
  {
    "id": "36a8eed6a3",
    "label": "Copy Data to 'NESTED_INGEST_JSON' Table",
    "type": "io"
  },
  {
    "id": "6ec6a67427",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Set the worksheet context

```sql
USE ROLE SYSADMIN;
USE DATABASE LIBRARY_CARD_CATALOG;
USE SCHEMA PUBLIC;
```

##### 2. Confirm the JSON file format

<p>Reuse the JSON_FILE_FORMAT created in the previous lesson. Its outer-array setting must be TRUE.</p><p>Confirm STRIP_OUTER_ARRAY is TRUE. If the format does not exist or the setting is incorrect, run the following block.</p>

```sql
DESC FILE FORMAT LIBRARY_CARD_CATALOG.PUBLIC.JSON_FILE_FORMAT;
CREATE OR REPLACE FILE FORMAT LIBRARY_CARD_CATALOG.PUBLIC.JSON_FILE_FORMAT
  TYPE = 'JSON'
  COMPRESSION = 'AUTO'
  ENABLE_OCTAL = FALSE
  ALLOW_DUPLICATE = FALSE
  STRIP_OUTER_ARRAY = TRUE
  STRIP_NULL_VALUES = FALSE
  IGNORE_UTF8_ERRORS = FALSE;
```

##### 3. Download the JSON Data File for this Lab

<p>Upload json_book_author_nested.txt to UTIL_DB.PUBLIC.MY_INTERNAL_STAGE using Snowsight. Then confirm that Snowflake can see it.</p><p>Expected: The LIST result contains json_book_author_nested.txt.</p>

```sql
CREATE OR REPLACE TABLE LIBRARY_CARD_CATALOG.PUBLIC.NESTED_INGEST_JSON
(
  RAW_NESTED_BOOK VARIANT
);

```

##### 4. Load the nested JSON

<p>Expected:</p><p>The COPY result shows LOADED, with 5 rows parsed</p><p>and 5 rows loaded.</p>

```sql
COPY INTO LIBRARY_CARD_CATALOG.PUBLIC.NESTED_INGEST_JSON
FROM @UTIL_DB.PUBLIC.MY_INTERNAL_STAGE/json_book_author_nested.txt
FILE_FORMAT = (
  FORMAT_NAME = LIBRARY_CARD_CATALOG.PUBLIC.JSON_FILE_FORMAT
);
```

```sql
SELECT COUNT(*) AS ROW_COUNT
FROM LIBRARY_CARD_CATALOG.PUBLIC.NESTED_INGEST_JSON;

SELECT RAW_NESTED_BOOK
FROM LIBRARY_CARD_CATALOG.PUBLIC.NESTED_INGEST_JSON;
```

#### Expected output

<p>DORA 17</p>

```sql
USE ROLE ACCOUNTADMIN;
USE DATABASE UTIL_DB;
USE SCHEMA PUBLIC;

SELECT GRADER(step, (actual = expected), actual, expected, description) AS graded_results FROM (
  SELECT 'DWW17' AS step,
    (SELECT row_count
     FROM LIBRARY_CARD_CATALOG.INFORMATION_SCHEMA.TABLES
     WHERE table_name = 'NESTED_INGEST_JSON') AS actual,
    5 AS expected,
    'Check number of rows' AS description
);
```

### Module: Tweets Lab - JSON Format

#### Explanation

<p>online file viewer for JSON</p><p>Introduction</p><p>This lab demonstrates how social-media JSON data can be loaded and analysed in Snowflake. A dedicated database and ingestion table are created to store tweet records, including nested users, hashtags, URLs, and other tweet entities.</p>

#### Overview

<p><strong>Required Files :</strong></p><p></p><p>File 1 (Git):</p><p><a target="_blank" rel="noopener noreferrer nofollow" href="https://github.com/atomcollectdsu-crypto/Snowflake-DWW-labfiles/blob/main/nutrition_tweets.json"><span style="color: rgb(255, 255, 255);"><mark data-color="#9900ff" style="background-color: rgb(153, 0, 255); color: inherit;">nutrition_tweets.json</mark></span></a></p>

#### Flow

```json
[
  {
    "id": "658eab320d",
    "label": "Goto Lab Worksheet",
    "type": "start"
  },
  {
    "id": "690d4af7c3",
    "label": "Create 'SOCIAL_MEDIA_FLOODGATES' DB",
    "type": "process"
  },
  {
    "id": "605b5ab70e",
    "label": "Create 'TWEET_INGEST' Table",
    "type": "process"
  },
  {
    "id": "1af0b17ecf",
    "label": "Create 'TWEET_JSON_FILE_FORMAT'  File Format",
    "type": "process"
  },
  {
    "id": "381e39d332",
    "label": "Download .json File",
    "type": "process"
  },
  {
    "id": "035c0b77a5",
    "label": "Upload .json to Staging and Verify",
    "type": "io"
  },
  {
    "id": "c1ab8702e9",
    "label": "Query .json file data with File Format",
    "type": "process"
  },
  {
    "id": "34427b51f9",
    "label": "Copy Data to 'TWEET_INGEST' Table",
    "type": "io"
  },
  {
    "id": "4010a7d9bd",
    "label": "Validate TWEET_INGEST Records",
    "type": "decision"
  },
  {
    "id": "5e85b1e181",
    "label": "Normalise the Records",
    "type": "process"
  },
  {
    "id": "545e79be7c",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Create the database

##### 2. Load the tweet data

##### 3. Query nested tweet fields

<p></p>

#### Expected output

<p>DORA 18</p><p>Expected Output</p><p>·&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; The SOCIAL_MEDIA_FLOODGATES database is created.</p><p>·&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; TWEET_INGEST is created in the PUBLIC schema.</p><p>·&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; The table contains exactly 9 tweet records .</p><p>·&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Tweet dates, users, hashtags, and URLs can be accessed using JSON path notation.</p><p>·&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Hashtag and URL arrays can be expanded using LATERAL FLATTEN .</p>

```sql
USE ROLE ACCOUNTADMIN;
USE DATABASE UTIL_DB;
USE SCHEMA PUBLIC;

SELECT GRADER(step, (actual = expected), actual, expected, description) AS graded_results FROM
(
  SELECT 'DWW18' AS step,
    (SELECT row_count
     FROM SOCIAL_MEDIA_FLOODGATES.INFORMATION_SCHEMA.TABLES
     WHERE table_name = 'TWEET_INGEST') AS actual,
    9 AS expected,
    'Check number of rows' AS description
);
```

### Module: Tweets Lab - Normalize Hashtags

#### Flow

```json
[
  {
    "id": "a261241b63",
    "label": "Goto Worksheet",
    "type": "start"
  },
  {
    "id": "1baae2964a",
    "label": "Verify  tweet data records",
    "type": "decision"
  },
  {
    "id": "3747459c62",
    "label": "Create 'URLS_NORMALIZED' View",
    "type": "process"
  },
  {
    "id": "c7907b5357",
    "label": "Create 'HASHTAGS_NORMALIZED' View",
    "type": "process"
  },
  {
    "id": "8b3e22ebab",
    "label": "Run DORA",
    "type": "end"
  }
]
```

#### Procedure

##### 1. Set the worksheet context

<p></p>

```sql
USE ROLE SYSADMIN;
USE DATABASE SOCIAL_MEDIA_FLOODGATES;
USE SCHEMA PUBLIC;
```

```sql
SELECT COUNT(*) AS TWEET_ROWS
FROM SOCIAL_MEDIA_FLOODGATES.PUBLIC.TWEET_INGEST;
```

##### 2. Create URLS_NORMALIZED

```sql
-- Create a view named URLS_NORMALIZED
CREATE OR REPLACE VIEW SOCIAL_MEDIA_FLOODGATES.PUBLIC.URLS_NORMALIZED AS

SELECT

    -- Get the user's name from the JSON data
    RAW_STATUS:user:name::STRING AS USER_NAME,

    -- Get the Tweet ID from the JSON data
    RAW_STATUS:id::NUMBER AS TWEET_ID,

    -- Get the display URL from each URL object
    VALUE:display_url::STRING AS URL_USED

-- Read data from the TWEET_INGEST table
FROM SOCIAL_MEDIA_FLOODGATES.PUBLIC.TWEET_INGEST,

-- Convert the URLs array into separate rows
LATERAL FLATTEN(INPUT => RAW_STATUS:entities:urls);

-- Display all records from the view
SELECT *
FROM SOCIAL_MEDIA_FLOODGATES.PUBLIC.URLS_NORMALIZED;
```

##### 3. Create HASHTAGS_NORMALIZED

```sql
CREATE OR REPLACE VIEW SOCIAL_MEDIA_FLOODGATES.PUBLIC.HASHTAGS_NORMALIZED AS
SELECT
    RAW_STATUS:user:name::STRING AS USER_NAME,
    RAW_STATUS:id::NUMBER AS TWEET_ID,
    VALUE:text::STRING AS HASHTAG_USED
FROM SOCIAL_MEDIA_FLOODGATES.PUBLIC.TWEET_INGEST,
LATERAL FLATTEN(INPUT => RAW_STATUS:entities:hashtags);

SELECT
    RAW_STATUS:user:name::STRING AS USER_NAME,
    RAW_STATUS:id::NUMBER AS TWEET_ID,
    VALUE:text::STRING AS HASHTAG_USED
FROM SOCIAL_MEDIA_FLOODGATES.PUBLIC.TWEET_INGEST,
LATERAL FLATTEN(INPUT => RAW_STATUS:entities:hashtags);
```

#### Expected output

<p>Run DORA</p><p>Expected Output</p><p>·&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; URLS_NORMALIZED is created to display URL information in a tabular structure.</p><p>·&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; HASHTAGS_NORMALIZED is created in SOCIAL_MEDIA_FLOODGATES.PUBLIC .</p><p>·&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; The hashtag view contains: USER_NAME TWEET_ID HASHTAG_USED</p><p>·&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; USER_NAME</p><p>·&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; TWEET_ID</p><p>·&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; HASHTAG_USED</p><p>·&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Each hashtag appears as a separate row.</p><p>·&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; DORA check DWW19 confirms that the required view exists.</p>

```sql
USE ROLE ACCOUNTADMIN;
USE DATABASE UTIL_DB;
USE SCHEMA PUBLIC;

SELECT GRADER(step, (actual = expected), actual, expected, description) AS graded_results FROM
(
  SELECT 'DWW19' AS step,
    (SELECT COUNT(*)
     FROM SOCIAL_MEDIA_FLOODGATES.INFORMATION_SCHEMA.VIEWS
     WHERE table_name = 'HASHTAGS_NORMALIZED') AS actual,
    1 AS expected,
    'Check number of rows' AS description
);
```
