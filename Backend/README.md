# Backend Development Course

Welcome to the Backend section! This part starts with running JavaScript on the server using Node.js and managing code with modules and npm.

All code examples are simple and uncommented, and each part has its own study guide.

> [!TIP]
> **Study Guide Available**: For step-by-step explanations, read the [Part 1 Study Guide](part_1/part_1.md).

---

## 🏃 How to Run the Examples

Open a terminal in `Backend/part_1/` and run a file with Node:

```bash
node 01_what_is_node.js
```

Chapter 9 needs its package installed first:

```bash
cd 09_installing_packages
npm install
node app.js
```

---

## 🗺️ Part 1 Chapters: Node.js

| Chapter | Topic | Code File Link | Description |
| :---: | :--- | :--- | :--- |
| **01** | **What is Node.js?** | [01_what_is_node.js](part_1/01_what_is_node.js) | Run JavaScript outside the browser. |
| **02** | **Node Installation** | [02_check_installation.js](part_1/02_check_installation.js) | Install and check Node. |
| **03** | **Node REPL** | [03_node_repl.js](part_1/03_node_repl.js) | Try code interactively. |
| **04** | **Node Files** | [04_node_files.js](part_1/04_node_files.js) | Run JavaScript files. |
| **05** | **Process in Node** | [05_process.js](part_1/05_process.js) | Read command-line arguments. |
| **06** | **Export in Files** | [06_export_in_files/](part_1/06_export_in_files/app.js) | Share code with `module.exports`. |
| **07** | **Export in Directories** | [07_export_in_directories/](part_1/07_export_in_directories/app.js) | Load a folder with `index.js`. |
| **08** | **What is npm?** | [Guide](part_1/part_1.md) | Learn about the package manager. |
| **09** | **Installing Packages** | [09_installing_packages/](part_1/09_installing_packages/app.js) | Install and use a package. |
| **10** | **package.json** | [10_package_json/](part_1/10_package_json/package.json) | Describe a project and add scripts. |
| **11** | **Local vs Global Installation** | [Guide](part_1/part_1.md) | Choose where packages live. |
| **12** | **Import Modules** | [12_import_modules/](part_1/12_import_modules/app.js) | Use ES Modules. |

---

## 🗺️ Part 2 Chapters: Express

Study guide: [part_2.md](part_2/part_2.md). Run `npm install` once inside `Backend/part_2/`, then start a lesson with `node 02_getting_started.js`.

| Chapter | Topic | Code File Link | Description |
| :---: | :--- | :--- | :--- |
| **01** | **What is Express?** | [01_what_is_express.js](part_2/01_what_is_express.js) | Compare with a plain Node server. |
| **02** | **Getting Started** | [02_getting_started.js](part_2/02_getting_started.js) | Create an Express server. |
| **03** | **Handling Requests** | [03_handling_requests.js](part_2/03_handling_requests.js) | Read the request. |
| **04** | **Sending a Response** | [04_sending_a_response.js](part_2/04_sending_a_response.js) | Send text, HTML, JSON, and redirects. |
| **05** | **Routing** | [05_routing.js](part_2/05_routing.js) | Match methods and paths. |
| **06** | **Installing Nodemon** | [06_installing_nodemon.js](part_2/06_installing_nodemon.js) | Restart automatically on save. |
| **07** | **Path Parameters** | [07_path_parameters.js](part_2/07_path_parameters.js) | Read values from the URL path. |
| **08** | **Query Strings** | [08_query_strings.js](part_2/08_query_strings.js) | Read search and filter values. |

---

## 🗺️ Part 3 Chapters: EJS

Study guide: [part_3.md](part_3/part_3.md). Run `npm install` once inside `Backend/part_3/`, then start a lesson with `node 02_using_ejs.js`.

| Chapter | Topic | Code File Link | Description |
| :---: | :--- | :--- | :--- |
| **01** | **What is Templating?** | [01_what_is_templating.js](part_3/01_what_is_templating.js) | Compare manual HTML with a template. |
| **02** | **Using EJS** | [02_using_ejs.js](part_3/02_using_ejs.js) | Render a first view. |
| **03** | **Views Directory** | [03_views_directory.js](part_3/03_views_directory.js) | Set a reliable views path. |
| **04** | **Interpolation Syntax** | [04_interpolation_syntax.js](part_3/04_interpolation_syntax.js) | Use the EJS tags safely. |
| **05** | **Passing Data to EJS** | [05_passing_data.js](part_3/05_passing_data.js) | Send values to a template. |
| **06** | **Instagram EJS** | [06_instagram_ejs.js](part_3/06_instagram_ejs.js) | Render a page from a username. |
| **07** | **Conditional Statements** | [07_conditional_statements.js](part_3/07_conditional_statements.js) | Show different HTML by value. |
| **08** | **Loops** | [08_loops.js](part_3/08_loops.js) | Repeat HTML for a list. |
| **09** | **data.json** | [data.json](part_3/data.json) | Use sample profile data. |
| **10** | **Instagram Page with EJS** | [10_instagram_page.js](part_3/10_instagram_page.js) | Build a data-driven profile. |
| **11** | **Serving Static Files** | [11_serving_static_files.js](part_3/11_serving_static_files.js) | Serve CSS and browser JS. |
| **12** | **Includes** | [12_includes.js](part_3/12_includes.js) | Reuse shared page parts. |

---

## 🗺️ Miscellaneous Chapters: POST & OOP

Study guide: [miscellaneous.md](miscellaneous/miscellaneous.md). Run `npm install` once inside `Backend/miscellaneous/`, then start with `node 01_get_and_post.js`.

| Chapter | Topic | Code File Link | Description |
| :---: | :--- | :--- | :--- |
| **01** | **GET & POST Requests** | [01_get_and_post.js](miscellaneous/01_get_and_post.js) | Compare query strings and bodies. |
| **02** | **Handling POST Requests** | [02_handling_post_requests.js](miscellaneous/02_handling_post_requests.js) | Parse and validate request bodies. |
| **03** | **Revisiting JS (OOP)** | [03_revisiting_oop.js](miscellaneous/03_revisiting_oop.js) | Group data and behavior. |
| **04** | **Object Prototypes** | [04_object_prototypes.js](miscellaneous/04_object_prototypes.js) | Follow the prototype chain. |
| **05** | **Factory Functions** | [05_factory_functions.js](miscellaneous/05_factory_functions.js) | Create objects with a function. |
| **06** | **New Operator** | [06_new_operator.js](miscellaneous/06_new_operator.js) | Share methods with constructors. |
| **07** | **Classes in JS** | [07_classes.js](miscellaneous/07_classes.js) | Use class syntax. |
| **08** | **Inheritance** | [08_inheritance.js](miscellaneous/08_inheritance.js) | Extend a parent class. |
| **09** | **Summary Sheet** | [Guide](miscellaneous/miscellaneous.md) | Compare the main ideas. |

---

## 🗺️ Part 4 Chapters: REST

Study guide: [part_4.md](part_4/part_4.md). Run `npm install` once inside `Backend/part_4/`, then start with `npm run dev`.

| Chapter | Topic | Code File Link | Description |
| :---: | :--- | :--- | :--- |
| **01** | **What is REST?** | [01_what_is_rest.js](part_4/01_what_is_rest.js) | See the standard routes. |
| **02** | **CRUD Operations** | [02_crud_operations.js](part_4/02_crud_operations.js) | Create, read, update, and delete. |
| **03** | **Creating RESTful APIs** | [03_creating_restful_apis.js](part_4/03_creating_restful_apis.js) | Set up the API. |
| **04** | **Index Route** | [04_index_route.js](part_4/04_index_route.js) | List all posts. |
| **05** | **Create & New Route** | [05_create_and_new_route.js](part_4/05_create_and_new_route.js) | Show a form and add a post. |
| **06** | **Redirect** | [06_redirect.js](part_4/06_redirect.js) | Redirect after a change. |
| **07** | **Show Route** | [07_show_route.js](part_4/07_show_route.js) | Show one post. |
| **08** | **Creating Ids (UUID)** | [08_creating_ids.js](part_4/08_creating_ids.js) | Generate unique ids. |
| **09** | **Update Route** | [09_update_route.js](part_4/09_update_route.js) | Change a post with PATCH. |
| **10** | **Edit Route** | [10_edit_route.js](part_4/10_edit_route.js) | Edit through an HTML form. |
| **11** | **Destroy Route** | [11_destroy_route.js](part_4/11_destroy_route.js) | Delete a post. |

---

## 🗺️ SQL Part 1 Chapters: Starting with SQL

Study guide: [sql_part_1.md](sql_part_1/sql_part_1.md). Install MySQL, then run each file in order from `Backend/sql_part_1/` with `mysql -u root -p < 07_first_database.sql`.

| Chapter | Topic | Code File Link | Description |
| :---: | :--- | :--- | :--- |
| **01** | **What is a Database?** | [Guide](sql_part_1/sql_part_1.md) | Store data that lasts. |
| **02** | **SQL vs NoSQL** | [Guide](sql_part_1/sql_part_1.md) | Compare tables and documents. |
| **03** | **What is SQL?** | [Guide](sql_part_1/sql_part_1.md) | Learn the query language. |
| **04** | **What is a Table?** | [Guide](sql_part_1/sql_part_1.md) | Rows and columns. |
| **05** | **(Windows) Installation** | [Guide](sql_part_1/sql_part_1.md) | Install MySQL on Windows. |
| **06** | **(Mac) Installation** | [Guide](sql_part_1/sql_part_1.md) | Install MySQL on Mac. |
| **07** | **Our First Database** | [07_first_database.sql](sql_part_1/07_first_database.sql) | Create and drop a database. |
| **08** | **Our First Table** | [08_first_table.sql](sql_part_1/08_first_table.sql) | Create a table and add rows. |
| **09** | **Database Queries** | [09_database_queries.sql](sql_part_1/09_database_queries.sql) | List and inspect databases. |
| **10** | **CREATE Table** | [10_create_table.sql](sql_part_1/10_create_table.sql) | Pick column data types. |
| **11** | **What are Constraints?** | [11_constraints.sql](sql_part_1/11_constraints.sql) | Add rules to columns. |
| **12** | **Key Constraints** | [12_key_constraints.sql](sql_part_1/12_key_constraints.sql) | Primary keys and auto increment. |
| **13** | **Primary & Foreign Keys** | [12_key_constraints.sql](sql_part_1/12_key_constraints.sql) | Link two tables. |
| **14** | **INSERT into Table** | [14_insert.sql](sql_part_1/14_insert.sql) | Add one or many rows. |
| **15** | **SELECT Command** | [15_select.sql](sql_part_1/15_select.sql) | Read rows back. |

---

## 🗺️ SQL Part 2 Chapters: Queries & Changes

Study guide: [sql_part_2.md](sql_part_2/sql_part_2.md). Run `mysql -u root -p < 00_setup.sql` once inside `Backend/sql_part_2/`, then any lesson the same way.

| Chapter | Topic | Code File Link | Description |
| :---: | :--- | :--- | :--- |
| **01** | **Where Clause** | [01_where.sql](sql_part_2/01_where.sql) | Filter rows. |
| **02** | **Operators in Where** | [02_operators.sql](sql_part_2/02_operators.sql) | Arithmetic and comparison. |
| **03** | **Frequently Used Operators** | [03_frequent_operators.sql](sql_part_2/03_frequent_operators.sql) | `AND`, `IN`, `BETWEEN`, `LIKE`. |
| **04** | **Limit Clause** | [04_limit.sql](sql_part_2/04_limit.sql) | Cap the number of rows. |
| **05** | **Order By Clause** | [05_order_by.sql](sql_part_2/05_order_by.sql) | Sort results. |
| **06** | **Aggregate Functions** | [06_aggregate_functions.sql](sql_part_2/06_aggregate_functions.sql) | Count, sum, and average. |
| **07** | **Group By Clause** | [07_group_by.sql](sql_part_2/07_group_by.sql) | Aggregate per group. |
| **08** | **Having Clause** | [08_having.sql](sql_part_2/08_having.sql) | Filter groups. |
| **09** | **General Order** | [09_general_order.sql](sql_part_2/09_general_order.sql) | Write clauses in order. |
| **10** | **UPDATE Table** | [10_update.sql](sql_part_2/10_update.sql) | Change rows. |
| **11** | **DELETE Table** | [11_delete.sql](sql_part_2/11_delete.sql) | Remove rows. |
| **12** | **ALTER Table** | [12_alter.sql](sql_part_2/12_alter.sql) | Change columns. |
| **13** | **TRUNCATE Table** | [13_truncate.sql](sql_part_2/13_truncate.sql) | Empty a table. |
| **14** | **Practice Qs1** | [14_practice_1.sql](sql_part_2/14_practice_1.sql) | Group, sort, and filter. |
| **15** | **Practice Qs2** | [15_practice_2.sql](sql_part_2/15_practice_2.sql) | Create, alter, and update. |

---

## 🗺️ Part 5 Chapters: Node with SQL

Study guide: [part_5.md](part_5/part_5.md). Inside `Backend/part_5/`, run `npm install`, copy `.env.example` to `.env`, and run `mysql -u root -p < schema.sql`. Then start with `npm run dev`.

| Chapter | Topic | Code File Link | Description |
| :---: | :--- | :--- | :--- |
| **01** | **Using Faker** | [01_using_faker.js](part_5/01_using_faker.js) | Generate fake users. |
| **02** | **MySQL Package** | [02_mysql_package.js](part_5/02_mysql_package.js) | Connect Node to MySQL. |
| **03** | **Using SQL from CLI** | [schema.sql](part_5/schema.sql) | Run a `.sql` file. |
| **04** | **CREATE Table user** | [schema.sql](part_5/schema.sql) | Create the users table. |
| **05** | **INSERT INTO user** | [05_insert_user.js](part_5/05_insert_user.js) | Insert with placeholders. |
| **06** | **Insert in Bulk** | [06_insert_in_bulk.js](part_5/06_insert_in_bulk.js) | Insert 100 users at once. |
| **07** | **Routing** | [07_routing.js](part_5/07_routing.js) | Plan the app's routes. |
| **08** | **Home Route** | [08_home_route.js](part_5/08_home_route.js) | Count users. |
| **09** | **Add Template** | [09_add_template.js](part_5/09_add_template.js) | Render the count with EJS. |
| **10** | **Show Route** | [10_show_route.js](part_5/10_show_route.js) | List users in a table. |
| **11** | **Edit Route** | [11_edit_route.js](part_5/11_edit_route.js) | Show the edit form. |
| **12** | **Update Route** | [12_update_route.js](part_5/12_update_route.js) | Change a username. |

---

## 🗺️ MongoDB Part 1 Chapters: Shell & CRUD

Study guide: [mongodb_part_1.md](mongodb_part_1/mongodb_part_1.md). Start MongoDB as the guide shows, then run `docker exec mongodb mongosh --quiet 00_setup.js` and any lesson the same way.

| Chapter | Topic | Code File Link | Description |
| :---: | :--- | :--- | :--- |
| **01** | **The Mongo Shell** | [01_mongo_shell.js](mongodb_part_1/01_mongo_shell.js) | Connect and run commands. |
| **02** | **How We Store Data (BSON)** | [02_bson.js](mongodb_part_1/02_bson.js) | Compare JSON and BSON types. |
| **03** | **Document & Collection** | [03_document_and_collection.js](mongodb_part_1/03_document_and_collection.js) | Group documents in collections. |
| **04** | **INSERT in DB (insertOne)** | [04_insert_one.js](mongodb_part_1/04_insert_one.js) | Add one document. |
| **05** | **INSERT in DB (insertMany)** | [05_insert_many.js](mongodb_part_1/05_insert_many.js) | Add several documents. |
| **06** | **FIND in DB** | [06_find.js](mongodb_part_1/06_find.js) | Read and filter documents. |
| **07** | **Query Operators** | [07_query_operators.js](mongodb_part_1/07_query_operators.js) | `$gt`, `$in`, `$or`, and more. |
| **08** | **UPDATE in DB** | [08_update.js](mongodb_part_1/08_update.js) | Change documents with `$set`. |
| **09** | **Nesting** | [09_nesting.js](mongodb_part_1/09_nesting.js) | Query objects and arrays. |
| **10** | **DELETE in DB** | [10_delete.js](mongodb_part_1/10_delete.js) | Remove documents. |

---

## 🗺️ MongoDB Part 2 Chapters: Mongoose

Study guide: [mongodb_part_2.md](mongodb_part_2/mongodb_part_2.md). Start MongoDB, run `npm install` once inside `Backend/mongodb_part_2/`, then run any lesson with `node 02_installation_and_setup.js`.

| Chapter | Topic | Code File Link | Description |
| :---: | :--- | :--- | :--- |
| **01** | **What is Mongoose?** | [Guide](mongodb_part_2/mongodb_part_2.md) | See why Node apps use it. |
| **02** | **Installation & Setup** | [02_installation_and_setup.js](mongodb_part_2/02_installation_and_setup.js) | Connect Node to MongoDB. |
| **03** | **Schema** | [03_schema.js](mongodb_part_2/03_schema.js) | Describe a document's shape. |
| **04** | **Models** | [04_models.js](mongodb_part_2/04_models.js) | Build a class for a collection. |
| **05** | **Insert in Mongoose** | [05_insert.js](mongodb_part_2/05_insert.js) | Use `save()` and `create()`. |
| **06** | **Insert Multiple** | [06_insert_multiple.js](mongodb_part_2/06_insert_multiple.js) | Add several documents. |
| **07** | **Find in Mongoose** | [07_find.js](mongodb_part_2/07_find.js) | Read documents. |
| **08** | **Update in Mongoose** | [08_update.js](mongodb_part_2/08_update.js) | Change documents and read counts. |
| **09** | **FindAndUpdate** | [09_find_and_update.js](mongodb_part_2/09_find_and_update.js) | Update and get the document back. |
| **10** | **Delete in Mongoose** | [10_delete.js](mongodb_part_2/10_delete.js) | Remove documents. |
| **11** | **Schema Validations** | [11_schema_validations.js](mongodb_part_2/11_schema_validations.js) | Reject invalid data. |
| **12** | **SchemaType Options** | [12_schematype_options.js](mongodb_part_2/12_schematype_options.js) | Use defaults, limits, and enums. |
| **13** | **Validation in Updation & Errors** | [13_validation_in_updates.js](mongodb_part_2/13_validation_in_updates.js) | Validate updates and read errors. |
