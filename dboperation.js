// // var config = require('./dbconfig');
// // var sql = require('mssql');

// // // ایجاد connection pool
// // let poolPromise;

// // async function getPool() {
// //     if (!poolPromise) {
// //         poolPromise = new sql.ConnectionPool(config)
// //             .connect()
// //             .then(pool => {
// //                 console.log('✅ Connected to MSSQL');
// //                 return pool;
// //             })
// //             .catch(err => {
// //                 console.log('❌ Database Connection Failed! Bad Config: ', err);
// //                 throw err;
// //             });
// //     }
// //     return poolPromise;
// // }

// // // توابع عمومی برای چک کردن اتصال
// // async function checkDatabaseConnection() {
// //     try {
// //         let pool = await getPool();
// //         const result = await pool.request().query('SELECT 1 as connectionTest');
        
// //         if (result.recordset.length > 0) {
// //             console.log('✅ Connection to database is successful');
// //             return true;
// //         } else {
// //             console.log('❌ Connection test failed');
// //             return false;
// //         }
// //     } catch (error) {
// //         console.log('❌ Database connection error:', error.message);
// //         return false;
// //     }
// // }

// // async function checkConnectionWithDetails() {
// //     try {
// //         let pool = await getPool();
// //         const result = await pool.request().query('SELECT @@VERSION as version, GETDATE() as serverTime');
        
// //         console.log('✅ Database connection is active');
// //         console.log('📅 Server Time:', result.recordset[0].serverTime);
// //         console.log('🔧 Database Version:', result.recordset[0].version);
        
// //         return {
// //             connected: true,
// //             serverTime: result.recordset[0].serverTime,
// //             version: result.recordset[0].version
// //         };
// //     } catch (error) {
// //         console.log('❌ Database connection failed:', error.message);
// //         return {
// //             connected: false,
// //             error: error.message
// //         };
// //     }
// // }

// // async function startConnectionMonitor(interval = 30000) {
// //     console.log('🔄 Starting database connection monitor...');
    
// //     setInterval(async () => {
// //         await checkDatabaseConnection();
// //     }, interval);
// // }

// // // ========== S00_system ==========
// // async function getSystem() {
// //     try {
// //         console.log('🔍 Fetching all systems...');
// //         let pool = await getPool();
// //         const result = await pool.request().query('SELECT * FROM S00_system WHERE isActive = 1');
// //         console.log(`✅ Found ${result.recordset.length} systems`);
// //         return result.recordset;
// //     } catch (error) {
// //         console.log('❌ Error in getSystem:', error);
// //         throw error;
// //     }
// // }

// // async function getSystemById(id) {
// //     try {
// //         console.log(`🔍 Fetching system with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('SELECT * FROM S00_system WHERE id = @id AND isActive = 1');
        
// //         if (result.recordset.length > 0) {
// //             console.log(`✅ System found: ${result.recordset[0].name}`);
// //         } else {
// //             console.log(`⚠️ System not found with ID: ${id}`);
// //         }
// //         return result.recordset[0];
// //     } catch (error) {
// //         console.log('❌ Error in getSystemById:', error);
// //         throw error;
// //     }
// // }


// // const generateSystemId = async (pool) => {
// //     const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_system');
// //     return result.recordset[0].nextId;
// // };

// // async function addSystem(systemData) {
// //     try {

// //         let id;
        
// //         // Check if ID is provided in the request, otherwise generate one
      


// //         console.log(`🆕 Adding new system: ${systemData.name}`);
// //         let pool = await getPool();

// //         if (systemData.id) {
// //             id = systemData.id;
// //         } else {
// //             id = await generateSystemId(pool);
// //         }

        
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .input('name', sql.NVarChar(100), systemData.name)
// //             .input('code', sql.NChar(3), systemData.code)
// //             .input('sortOrder', sql.Int, systemData.sortOrder)
// //             .input('routPath', sql.NVarChar(50), systemData.routPath)
// //             .input('icon', sql.NVarChar(100), systemData.icon)
// //             .input('isActive', sql.Bit, systemData.isActive !== undefined ? systemData.isActive : 1)
// //             .query(`INSERT INTO S00_system (id, name, code, sortOrder, routPath, icon, isActive) 
// //                     VALUES (@id, @name, @code, @sortOrder, @routPath, @icon, @isActive)`);
        
// //         console.log(`✅ System added successfully: ${systemData.name}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in addSystem:', error);
// //         throw error;
// //     }
// // }

// // async function updateSystem(systemData) {
// //     try {
// //         console.log(`✏️ Updating system with ID: ${systemData.id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, systemData.id)
// //             .input('name', sql.NVarChar(100), systemData.name)
// //             .input('code', sql.NChar(3), systemData.code)
// //             .input('sortOrder', sql.Int, systemData.sortOrder)
// //             .input('routPath', sql.NVarChar(50), systemData.routPath)
// //             .input('icon', sql.NVarChar(100), systemData.icon)
// //             .input('isActive', sql.Bit, systemData.isActive)
// //             .query(`UPDATE S00_system SET name = @name, code = @code, sortOrder = @sortOrder, 
// //                     routPath = @routPath, icon = @icon, isActive = @isActive WHERE id = @id`);
        
// //         console.log(`✅ System updated successfully: ${systemData.name}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in updateSystem:', error);
// //         throw error;
// //     }
// // }

// // async function deleteSystem(id) {
// //     try {
// //         console.log(`🗑️ Deleting system with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('UPDATE S00_system SET isActive = 0 WHERE id = @id');
        
// //         console.log(`✅ System deleted successfully: ${id}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in deleteSystem:', error);
// //         throw error;
// //     }
// // }

// // // ========== S00_subSystem ==========
// // async function getSubSystem() {
// //     try {
// //         console.log('🔍 Fetching all subsystems...');
// //         let pool = await getPool();
// //         const result = await pool.request().query('SELECT * FROM S00_subSystem WHERE isActive = 1');
// //         console.log(`✅ Found ${result.recordset.length} subsystems`);
// //         return result.recordset;
// //     } catch (error) {
// //         console.log('❌ Error in getSubSystem:', error);
// //         throw error;
// //     }
// // }

// // async function getSubSystemById(id) {
// //     try {
// //         console.log(`🔍 Fetching subsystem with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('SELECT * FROM S00_subSystem WHERE id = @id AND isActive = 1');
        
// //         if (result.recordset.length > 0) {
// //             console.log(`✅ SubSystem found: ${result.recordset[0].name}`);
// //         } else {
// //             console.log(`⚠️ SubSystem not found with ID: ${id}`);
// //         }
// //         return result.recordset[0];
// //     } catch (error) {
// //         console.log('❌ Error in getSubSystemById:', error);
// //         throw error;
// //     }
// // }

// // async function addSubSystem(subSystemData) {
// //     try {
// //         console.log(`🆕 Adding new subsystem: ${subSystemData.name}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, subSystemData.id)
// //             .input('systemId', sql.BigInt, subSystemData.systemId)
// //             .input('name', sql.NVarChar(100), subSystemData.name)
// //             .input('sortOrder', sql.Int, subSystemData.sortOrder)
// //             .input('routPath', sql.NVarChar(50), subSystemData.routPath)
// //             .input('icon', sql.NVarChar(100), subSystemData.icon)
// //             .input('hasExclusiveReport', sql.Bit, subSystemData.hasExclusiveReport !== undefined ? subSystemData.hasExclusiveReport : 0)
// //             .input('isActive', sql.Bit, subSystemData.isActive !== undefined ? subSystemData.isActive : 1)
// //             .query(`INSERT INTO S00_subSystem (id, systemId, name, sortOrder, routPath, icon, hasExclusiveReport, isActive) 
// //                     VALUES (@id, @systemId, @name, @sortOrder, @routPath, @icon, @hasExclusiveReport, @isActive)`);
        
// //         console.log(`✅ SubSystem added successfully: ${subSystemData.name}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in addSubSystem:', error);
// //         throw error;
// //     }
// // }

// // async function updateSubSystem(subSystemData) {
// //     try {
// //         console.log(`✏️ Updating subsystem with ID: ${subSystemData.id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, subSystemData.id)
// //             .input('systemId', sql.BigInt, subSystemData.systemId)
// //             .input('name', sql.NVarChar(100), subSystemData.name)
// //             .input('sortOrder', sql.Int, subSystemData.sortOrder)
// //             .input('routPath', sql.NVarChar(50), subSystemData.routPath)
// //             .input('icon', sql.NVarChar(100), subSystemData.icon)
// //             .input('hasExclusiveReport', sql.Bit, subSystemData.hasExclusiveReport)
// //             .input('isActive', sql.Bit, subSystemData.isActive)
// //             .query(`UPDATE S00_subSystem SET systemId = @systemId, name = @name, sortOrder = @sortOrder, 
// //                     routPath = @routPath, icon = @icon, hasExclusiveReport = @hasExclusiveReport, 
// //                     isActive = @isActive WHERE id = @id`);
        
// //         console.log(`✅ SubSystem updated successfully: ${subSystemData.name}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in updateSubSystem:', error);
// //         throw error;
// //     }
// // }

// // async function deleteSubSystem(id) {
// //     try {
// //         console.log(`🗑️ Deleting subsystem with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('UPDATE S00_subSystem SET isActive = 0 WHERE id = @id');
        
// //         console.log(`✅ SubSystem deleted successfully: ${id}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in deleteSubSystem:', error);
// //         throw error;
// //     }
// // }

// // // ========== S00_component ==========
// // async function getComponent() {
// //     try {
// //         console.log('🔍 Fetching all components...');
// //         let pool = await getPool();
// //         const result = await pool.request().query('SELECT * FROM S00_component WHERE isActive = 1');
// //         console.log(`✅ Found ${result.recordset.length} components`);
// //         return result.recordset;
// //     } catch (error) {
// //         console.log('❌ Error in getComponent:', error);
// //         throw error;
// //     }
// // }

// // async function getComponentById(id) {
// //     try {
// //         console.log(`🔍 Fetching component with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('SELECT * FROM S00_component WHERE id = @id AND isActive = 1');
        
// //         if (result.recordset.length > 0) {
// //             console.log(`✅ Component found: ${result.recordset[0].componentName}`);
// //         } else {
// //             console.log(`⚠️ Component not found with ID: ${id}`);
// //         }
// //         return result.recordset[0];
// //     } catch (error) {
// //         console.log('❌ Error in getComponentById:', error);
// //         throw error;
// //     }
// // }

// // async function addComponent(componentData) {
// //     try {
// //         console.log(`🆕 Adding new component: ${componentData.componentName}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, componentData.id)
// //             .input('subSystemId', sql.BigInt, componentData.subSystemId)
// //             .input('parentId', sql.BigInt, componentData.parentId)
// //             .input('rootComponentId', sql.BigInt, componentData.rootComponentId)
// //             .input('componentType', sql.TinyInt, componentData.componentType)
// //             .input('isPartOfParent', sql.Bit, componentData.isPartOfParent !== undefined ? componentData.isPartOfParent : 0)
// //             .input('updateInsteadOfInsert', sql.Bit, componentData.updateInsteadOfInsert !== undefined ? componentData.updateInsteadOfInsert : 0)
// //             .input('componentName', sql.NVarChar(50), componentData.componentName)
// //             .input('caption', sql.NVarChar(50), componentData.caption)
// //             .input('sortOrder', sql.Int, componentData.sortOrder)
// //             .input('routPath', sql.NVarChar(50), componentData.routPath)
// //             .input('icon', sql.NVarChar(100), componentData.icon)
// //             .input('submitAPI', sql.NVarChar(100), componentData.submitAPI)
// //             .input('fetchDataAPI', sql.NVarChar(100), componentData.fetchDataAPI)
// //             .input('hasAttachment', sql.Bit, componentData.hasAttachment !== undefined ? componentData.hasAttachment : 0)
// //             .input('isActive', sql.Bit, componentData.isActive !== undefined ? componentData.isActive : 1)
// //             .input('tableName', sql.NVarChar(50), componentData.tableName)
// //             .input('extendedAttributes', sql.NVarChar(sql.MAX), componentData.extendedAttributes)
// //             .input('hasExclusiveReport', sql.Bit, componentData.hasExclusiveReport !== undefined ? componentData.hasExclusiveReport : 0)
// //             .input('targetPageType', sql.NVarChar(50), componentData.targetPageType)
// //             .input('isDynamic', sql.Bit, componentData.isDynamic !== undefined ? componentData.isDynamic : 1)
// //             .query(`INSERT INTO S00_component (id, subSystemId, parentId, rootComponentId, componentType, isPartOfParent, 
// //                     updateInsteadOfInsert, componentName, caption, sortOrder, routPath, icon, submitAPI, fetchDataAPI, 
// //                     hasAttachment, isActive, tableName, extendedAttributes, hasExclusiveReport, targetPageType, isDynamic) 
// //                     VALUES (@id, @subSystemId, @parentId, @rootComponentId, @componentType, @isPartOfParent, 
// //                     @updateInsteadOfInsert, @componentName, @caption, @sortOrder, @routPath, @icon, @submitAPI, @fetchDataAPI, 
// //                     @hasAttachment, @isActive, @tableName, @extendedAttributes, @hasExclusiveReport, @targetPageType, @isDynamic)`);
        
// //         console.log(`✅ Component added successfully: ${componentData.componentName}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in addComponent:', error);
// //         throw error;
// //     }
// // }

// // async function updateComponent(componentData) {
// //     try {
// //         console.log(`✏️ Updating component with ID: ${componentData.id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, componentData.id)
// //             .input('subSystemId', sql.BigInt, componentData.subSystemId)
// //             .input('parentId', sql.BigInt, componentData.parentId)
// //             .input('rootComponentId', sql.BigInt, componentData.rootComponentId)
// //             .input('componentType', sql.TinyInt, componentData.componentType)
// //             .input('isPartOfParent', sql.Bit, componentData.isPartOfParent)
// //             .input('updateInsteadOfInsert', sql.Bit, componentData.updateInsteadOfInsert)
// //             .input('componentName', sql.NVarChar(50), componentData.componentName)
// //             .input('caption', sql.NVarChar(50), componentData.caption)
// //             .input('sortOrder', sql.Int, componentData.sortOrder)
// //             .input('routPath', sql.NVarChar(50), componentData.routPath)
// //             .input('icon', sql.NVarChar(100), componentData.icon)
// //             .input('submitAPI', sql.NVarChar(100), componentData.submitAPI)
// //             .input('fetchDataAPI', sql.NVarChar(100), componentData.fetchDataAPI)
// //             .input('hasAttachment', sql.Bit, componentData.hasAttachment)
// //             .input('isActive', sql.Bit, componentData.isActive)
// //             .input('tableName', sql.NVarChar(50), componentData.tableName)
// //             .input('extendedAttributes', sql.NVarChar(sql.MAX), componentData.extendedAttributes)
// //             .input('hasExclusiveReport', sql.Bit, componentData.hasExclusiveReport)
// //             .input('targetPageType', sql.NVarChar(50), componentData.targetPageType)
// //             .input('isDynamic', sql.Bit, componentData.isDynamic)
// //             .query(`UPDATE S00_component SET subSystemId = @subSystemId, parentId = @parentId, rootComponentId = @rootComponentId, 
// //                     componentType = @componentType, isPartOfParent = @isPartOfParent, updateInsteadOfInsert = @updateInsteadOfInsert, 
// //                     componentName = @componentName, caption = @caption, sortOrder = @sortOrder, routPath = @routPath, icon = @icon, 
// //                     submitAPI = @submitAPI, fetchDataAPI = @fetchDataAPI, hasAttachment = @hasAttachment, isActive = @isActive, 
// //                     tableName = @tableName, extendedAttributes = @extendedAttributes, hasExclusiveReport = @hasExclusiveReport, 
// //                     targetPageType = @targetPageType, isDynamic = @isDynamic WHERE id = @id`);
        
// //         console.log(`✅ Component updated successfully: ${componentData.componentName}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in updateComponent:', error);
// //         throw error;
// //     }
// // }

// // async function deleteComponent(id) {
// //     try {
// //         console.log(`🗑️ Deleting component with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('UPDATE S00_component SET isActive = 0 WHERE id = @id');
        
// //         console.log(`✅ Component deleted successfully: ${id}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in deleteComponent:', error);
// //         throw error;
// //     }
// // }

// // // ========== S00_field ==========
// // async function getField() {
// //     try {
// //         console.log('🔍 Fetching all fields...');
// //         let pool = await getPool();
// //         const result = await pool.request().query('SELECT * FROM S00_field WHERE isActive = 1');
// //         console.log(`✅ Found ${result.recordset.length} fields`);
// //         return result.recordset;
// //     } catch (error) {
// //         console.log('❌ Error in getField:', error);
// //         throw error;
// //     }
// // }

// // async function getFieldById(id) {
// //     try {
// //         console.log(`🔍 Fetching field with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('SELECT * FROM S00_field WHERE id = @id AND isActive = 1');
        
// //         if (result.recordset.length > 0) {
// //             console.log(`✅ Field found: ${result.recordset[0].fieldName}`);
// //         } else {
// //             console.log(`⚠️ Field not found with ID: ${id}`);
// //         }
// //         return result.recordset[0];
// //     } catch (error) {
// //         console.log('❌ Error in getFieldById:', error);
// //         throw error;
// //     }
// // }

// // async function addField(fieldData) {
// //     try {
// //         console.log(`🆕 Adding new field: ${fieldData.fieldName}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, fieldData.id)
// //             .input('tableName', sql.NVarChar(50), fieldData.tableName)
// //             .input('fieldName', sql.NVarChar(50), fieldData.fieldName)
// //             .input('isPK', sql.Bit, fieldData.isPK !== undefined ? fieldData.isPK : 0)
// //             .input('aliasName', sql.NVarChar(101), fieldData.aliasName)
// //             .input('dataType', sql.NVarChar(50), fieldData.dataType)
// //             .input('maxLen', sql.Int, fieldData.maxLen)
// //             .input('minLen', sql.Int, fieldData.minLen)
// //             .input('isNullable', sql.Bit, fieldData.isNullable !== undefined ? fieldData.isNullable : 1)
// //             .input('description', sql.NVarChar(200), fieldData.description)
// //             .input('sortOrder', sql.Int, fieldData.sortOrder)
// //             .input('defaultValue', sql.NVarChar(50), fieldData.defaultValue)
// //             .input('isActive', sql.Bit, fieldData.isActive !== undefined ? fieldData.isActive : 1)
// //             .query(`INSERT INTO S00_field (id, tableName, fieldName, isPK, aliasName, dataType, maxLen, minLen, 
// //                     isNullable, description, sortOrder, defaultValue, isActive) 
// //                     VALUES (@id, @tableName, @fieldName, @isPK, @aliasName, @dataType, @maxLen, @minLen, 
// //                     @isNullable, @description, @sortOrder, @defaultValue, @isActive)`);
        
// //         console.log(`✅ Field added successfully: ${fieldData.fieldName}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in addField:', error);
// //         throw error;
// //     }
// // }

// // async function updateField(fieldData) {
// //     try {
// //         console.log(`✏️ Updating field with ID: ${fieldData.id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, fieldData.id)
// //             .input('tableName', sql.NVarChar(50), fieldData.tableName)
// //             .input('fieldName', sql.NVarChar(50), fieldData.fieldName)
// //             .input('isPK', sql.Bit, fieldData.isPK)
// //             .input('aliasName', sql.NVarChar(101), fieldData.aliasName)
// //             .input('dataType', sql.NVarChar(50), fieldData.dataType)
// //             .input('maxLen', sql.Int, fieldData.maxLen)
// //             .input('minLen', sql.Int, fieldData.minLen)
// //             .input('isNullable', sql.Bit, fieldData.isNullable)
// //             .input('description', sql.NVarChar(200), fieldData.description)
// //             .input('sortOrder', sql.Int, fieldData.sortOrder)
// //             .input('defaultValue', sql.NVarChar(50), fieldData.defaultValue)
// //             .input('isActive', sql.Bit, fieldData.isActive)
// //             .query(`UPDATE S00_field SET tableName = @tableName, fieldName = @fieldName, isPK = @isPK, 
// //                     aliasName = @aliasName, dataType = @dataType, maxLen = @maxLen, minLen = @minLen, 
// //                     isNullable = @isNullable, description = @description, sortOrder = @sortOrder, 
// //                     defaultValue = @defaultValue, isActive = @isActive WHERE id = @id`);
        
// //         console.log(`✅ Field updated successfully: ${fieldData.fieldName}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in updateField:', error);
// //         throw error;
// //     }
// // }

// // async function deleteField(id) {
// //     try {
// //         console.log(`🗑️ Deleting field with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('UPDATE S00_field SET isActive = 0 WHERE id = @id');
        
// //         console.log(`✅ Field deleted successfully: ${id}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in deleteField:', error);
// //         throw error;
// //     }
// // }

// // // ========== S00_component_field ==========
// // async function getComponentField() {
// //     try {
// //         console.log('🔍 Fetching all component fields...');
// //         let pool = await getPool();
// //         const result = await pool.request().query('SELECT * FROM S00_component_field WHERE isActive = 1');
// //         console.log(`✅ Found ${result.recordset.length} component fields`);
// //         return result.recordset;
// //     } catch (error) {
// //         console.log('❌ Error in getComponentField:', error);
// //         throw error;
// //     }
// // }

// // async function getComponentFieldById(id) {
// //     try {
// //         console.log(`🔍 Fetching component field with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('SELECT * FROM S00_component_field WHERE id = @id AND isActive = 1');
        
// //         if (result.recordset.length > 0) {
// //             console.log(`✅ Component field found with ID: ${id}`);
// //         } else {
// //             console.log(`⚠️ Component field not found with ID: ${id}`);
// //         }
// //         return result.recordset[0];
// //     } catch (error) {
// //         console.log('❌ Error in getComponentFieldById:', error);
// //         throw error;
// //     }
// // }

// // async function addComponentField(componentFieldData) {
// //     try {
// //         console.log(`🆕 Adding new component field`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('subSystemId', sql.BigInt, componentFieldData.subSystemId)
// //             .input('componentId', sql.BigInt, componentFieldData.componentId)
// //             .input('fieldId', sql.BigInt, componentFieldData.fieldId)
// //             .input('aliasName', sql.NVarChar(101), componentFieldData.aliasName)
// //             .input('baseTypeCode', sql.Int, componentFieldData.baseTypeCode)
// //             .input('sortOrder', sql.Int, componentFieldData.sortOrder)
// //             .input('caption', sql.NVarChar(100), componentFieldData.caption)
// //             .input('description', sql.NVarChar(200), componentFieldData.description)
// //             .input('isReadOnly', sql.Bit, componentFieldData.isReadOnly !== undefined ? componentFieldData.isReadOnly : 0)
// //             .input('isEnabled', sql.Bit, componentFieldData.isEnabled !== undefined ? componentFieldData.isEnabled : 1)
// //             .input('neverVisible', sql.Bit, componentFieldData.neverVisible !== undefined ? componentFieldData.neverVisible : 0)
// //             .input('isVisible', sql.Bit, componentFieldData.isVisible !== undefined ? componentFieldData.isVisible : 1)
// //             .input('isVisibleInGrid', sql.Bit, componentFieldData.isVisibleInGrid !== undefined ? componentFieldData.isVisibleInGrid : 1)
// //             .input('isMandatory', sql.Bit, componentFieldData.isMandatory !== undefined ? componentFieldData.isMandatory : 1)
// //             .input('isUnique', sql.Bit, componentFieldData.isUnique !== undefined ? componentFieldData.isUnique : 1)
// //             .input('uniquenessCheckAPI', sql.NVarChar(sql.MAX), componentFieldData.uniquenessCheckAPI)
// //             .input('needToValidate', sql.Bit, componentFieldData.needToValidate !== undefined ? componentFieldData.needToValidate : 1)
// //             .input('validationRule', sql.NVarChar(50), componentFieldData.validationRule)
// //             .input('useInSaveMethod', sql.Bit, componentFieldData.useInSaveMethod !== undefined ? componentFieldData.useInSaveMethod : 1)
// //             .input('useInOrderBy', sql.Bit, componentFieldData.useInOrderBy !== undefined ? componentFieldData.useInOrderBy : 0)
// //             .input('fetchDataAPI', sql.NVarChar(sql.MAX), componentFieldData.fetchDataAPI)
// //             .input('masterFieldId', sql.BigInt, componentFieldData.masterFieldId)
// //             .input('uiComponentType', sql.NVarChar(50), componentFieldData.uiComponentType)
// //             .input('isActive', sql.Bit, componentFieldData.isActive !== undefined ? componentFieldData.isActive : 1)
// //             .input('attachedField', sql.NVarChar(150), componentFieldData.attachedField)
// //             .input('fetchDataCondition', sql.NVarChar(sql.MAX), componentFieldData.fetchDataCondition)
// //             .input('fieldType', sql.TinyInt, componentFieldData.fieldType)
// //             .input('isFullLength', sql.Bit, componentFieldData.isFullLength !== undefined ? componentFieldData.isFullLength : 0)
// //             .input('fieldSum', sql.Int, componentFieldData.fieldSum)
// //             .query(`INSERT INTO S00_component_field (subSystemId, componentId, fieldId, aliasName, baseTypeCode, sortOrder, 
// //                     caption, description, isReadOnly, isEnabled, neverVisible, isVisible, isVisibleInGrid, isMandatory, 
// //                     isUnique, uniquenessCheckAPI, needToValidate, validationRule, useInSaveMethod, useInOrderBy, 
// //                     fetchDataAPI, masterFieldId, uiComponentType, isActive, attachedField, fetchDataCondition, 
// //                     fieldType, isFullLength, fieldSum) 
// //                     VALUES (@subSystemId, @componentId, @fieldId, @aliasName, @baseTypeCode, @sortOrder, 
// //                     @caption, @description, @isReadOnly, @isEnabled, @neverVisible, @isVisible, @isVisibleInGrid, 
// //                     @isMandatory, @isUnique, @uniquenessCheckAPI, @needToValidate, @validationRule, @useInSaveMethod, 
// //                     @useInOrderBy, @fetchDataAPI, @masterFieldId, @uiComponentType, @isActive, @attachedField, 
// //                     @fetchDataCondition, @fieldType, @isFullLength, @fieldSum)`);
        
// //         console.log(`✅ Component field added successfully`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in addComponentField:', error);
// //         throw error;
// //     }
// // }

// // async function updateComponentField(componentFieldData) {
// //     try {
// //         console.log(`✏️ Updating component field with ID: ${componentFieldData.id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, componentFieldData.id)
// //             .input('subSystemId', sql.BigInt, componentFieldData.subSystemId)
// //             .input('componentId', sql.BigInt, componentFieldData.componentId)
// //             .input('fieldId', sql.BigInt, componentFieldData.fieldId)
// //             .input('aliasName', sql.NVarChar(101), componentFieldData.aliasName)
// //             .input('baseTypeCode', sql.Int, componentFieldData.baseTypeCode)
// //             .input('sortOrder', sql.Int, componentFieldData.sortOrder)
// //             .input('caption', sql.NVarChar(100), componentFieldData.caption)
// //             .input('description', sql.NVarChar(200), componentFieldData.description)
// //             .input('isReadOnly', sql.Bit, componentFieldData.isReadOnly)
// //             .input('isEnabled', sql.Bit, componentFieldData.isEnabled)
// //             .input('neverVisible', sql.Bit, componentFieldData.neverVisible)
// //             .input('isVisible', sql.Bit, componentFieldData.isVisible)
// //             .input('isVisibleInGrid', sql.Bit, componentFieldData.isVisibleInGrid)
// //             .input('isMandatory', sql.Bit, componentFieldData.isMandatory)
// //             .input('isUnique', sql.Bit, componentFieldData.isUnique)
// //             .input('uniquenessCheckAPI', sql.NVarChar(sql.MAX), componentFieldData.uniquenessCheckAPI)
// //             .input('needToValidate', sql.Bit, componentFieldData.needToValidate)
// //             .input('validationRule', sql.NVarChar(50), componentFieldData.validationRule)
// //             .input('useInSaveMethod', sql.Bit, componentFieldData.useInSaveMethod)
// //             .input('useInOrderBy', sql.Bit, componentFieldData.useInOrderBy)
// //             .input('fetchDataAPI', sql.NVarChar(sql.MAX), componentFieldData.fetchDataAPI)
// //             .input('masterFieldId', sql.BigInt, componentFieldData.masterFieldId)
// //             .input('uiComponentType', sql.NVarChar(50), componentFieldData.uiComponentType)
// //             .input('isActive', sql.Bit, componentFieldData.isActive)
// //             .input('attachedField', sql.NVarChar(150), componentFieldData.attachedField)
// //             .input('fetchDataCondition', sql.NVarChar(sql.MAX), componentFieldData.fetchDataCondition)
// //             .input('fieldType', sql.TinyInt, componentFieldData.fieldType)
// //             .input('isFullLength', sql.Bit, componentFieldData.isFullLength)
// //             .input('fieldSum', sql.Int, componentFieldData.fieldSum)
// //             .query(`UPDATE S00_component_field SET subSystemId = @subSystemId, componentId = @componentId, 
// //                     fieldId = @fieldId, aliasName = @aliasName, baseTypeCode = @baseTypeCode, sortOrder = @sortOrder, 
// //                     caption = @caption, description = @description, isReadOnly = @isReadOnly, isEnabled = @isEnabled, 
// //                     neverVisible = @neverVisible, isVisible = @isVisible, isVisibleInGrid = @isVisibleInGrid, 
// //                     isMandatory = @isMandatory, isUnique = @isUnique, uniquenessCheckAPI = @uniquenessCheckAPI, 
// //                     needToValidate = @needToValidate, validationRule = @validationRule, useInSaveMethod = @useInSaveMethod, 
// //                     useInOrderBy = @useInOrderBy, fetchDataAPI = @fetchDataAPI, masterFieldId = @masterFieldId, 
// //                     uiComponentType = @uiComponentType, isActive = @isActive, attachedField = @attachedField, 
// //                     fetchDataCondition = @fetchDataCondition, fieldType = @fieldType, isFullLength = @isFullLength, 
// //                     fieldSum = @fieldSum WHERE id = @id`);
        
// //         console.log(`✅ Component field updated successfully: ${componentFieldData.id}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in updateComponentField:', error);
// //         throw error;
// //     }
// // }

// // async function deleteComponentField(id) {
// //     try {
// //         console.log(`🗑️ Deleting component field with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('UPDATE S00_component_field SET isActive = 0 WHERE id = @id');
        
// //         console.log(`✅ Component field deleted successfully: ${id}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in deleteComponentField:', error);
// //         throw error;
// //     }
// // }

// // // ========== S00_baseDefinition ==========
// // async function getBaseDefinition() {
// //     try {
// //         console.log('🔍 Fetching all base definitions...');
// //         let pool = await getPool();
// //         const result = await pool.request().query('SELECT * FROM S00_baseDefinition WHERE isDeleted = 0');
// //         console.log(`✅ Found ${result.recordset.length} base definitions`);
// //         return result.recordset;
// //     } catch (error) {
// //         console.log('❌ Error in getBaseDefinition:', error);
// //         throw error;
// //     }
// // }

// // async function getBaseDefinitionById(id) {
// //     try {
// //         console.log(`🔍 Fetching base definition with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('SELECT * FROM S00_baseDefinition WHERE id = @id AND isDeleted = 0');
        
// //         if (result.recordset.length > 0) {
// //             console.log(`✅ Base definition found: ${result.recordset[0].name}`);
// //         } else {
// //             console.log(`⚠️ Base definition not found with ID: ${id}`);
// //         }
// //         return result.recordset[0];
// //     } catch (error) {
// //         console.log('❌ Error in getBaseDefinitionById:', error);
// //         throw error;
// //     }
// // }

// // async function addBaseDefinition(baseDefinitionData) {
// //     try {
// //         console.log(`🆕 Adding new base definition: ${baseDefinitionData.name}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('baseDefinitionType', sql.Int, baseDefinitionData.baseDefinitionType)
// //             .input('name', sql.NVarChar(200), baseDefinitionData.name)
// //             .input('sortOrder', sql.Int, baseDefinitionData.sortOrder)
// //             .input('isDeleted', sql.Bit, baseDefinitionData.isDeleted !== undefined ? baseDefinitionData.isDeleted : 0)
// //             .query(`INSERT INTO S00_baseDefinition (baseDefinitionType, name, sortOrder, isDeleted) 
// //                     VALUES (@baseDefinitionType, @name, @sortOrder, @isDeleted)`);
        
// //         console.log(`✅ Base definition added successfully: ${baseDefinitionData.name}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in addBaseDefinition:', error);
// //         throw error;
// //     }
// // }

// // async function updateBaseDefinition(baseDefinitionData) {
// //     try {
// //         console.log(`✏️ Updating base definition with ID: ${baseDefinitionData.id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, baseDefinitionData.id)
// //             .input('baseDefinitionType', sql.Int, baseDefinitionData.baseDefinitionType)
// //             .input('name', sql.NVarChar(200), baseDefinitionData.name)
// //             .input('sortOrder', sql.Int, baseDefinitionData.sortOrder)
// //             .input('isDeleted', sql.Bit, baseDefinitionData.isDeleted)
// //             .query(`UPDATE S00_baseDefinition SET baseDefinitionType = @baseDefinitionType, name = @name, 
// //                     sortOrder = @sortOrder, isDeleted = @isDeleted WHERE id = @id`);
        
// //         console.log(`✅ Base definition updated successfully: ${baseDefinitionData.name}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in updateBaseDefinition:', error);
// //         throw error;
// //     }
// // }

// // async function deleteBaseDefinition(id) {
// //     try {
// //         console.log(`🗑️ Deleting base definition with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('UPDATE S00_baseDefinition SET isDeleted = 1 WHERE id = @id');
        
// //         console.log(`✅ Base definition deleted successfully: ${id}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in deleteBaseDefinition:', error);
// //         throw error;
// //     }
// // }

// // // ========== S00_fixedValue ==========
// // async function getFixedValue() {
// //     try {
// //         console.log('🔍 Fetching all fixed values...');
// //         let pool = await getPool();
// //         const result = await pool.request().query('SELECT * FROM S00_fixedValue WHERE isDeleted = 0');
// //         console.log(`✅ Found ${result.recordset.length} fixed values`);
// //         return result.recordset;
// //     } catch (error) {
// //         console.log('❌ Error in getFixedValue:', error);
// //         throw error;
// //     }
// // }

// // async function getFixedValueById(id) {
// //     try {
// //         console.log(`🔍 Fetching fixed value with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('SELECT * FROM S00_fixedValue WHERE id = @id AND isDeleted = 0');
        
// //         if (result.recordset.length > 0) {
// //             console.log(`✅ Fixed value found: ${result.recordset[0].name}`);
// //         } else {
// //             console.log(`⚠️ Fixed value not found with ID: ${id}`);
// //         }
// //         return result.recordset[0];
// //     } catch (error) {
// //         console.log('❌ Error in getFixedValueById:', error);
// //         throw error;
// //     }
// // }

// // async function addFixedValue(fixedValueData) {
// //     try {
// //         console.log(`🆕 Adding new fixed value: ${fixedValueData.name}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('fixedValueType', sql.Int, fixedValueData.fixedValueType)
// //             .input('name', sql.NVarChar(200), fixedValueData.name)
// //             .input('sortOrder', sql.Int, fixedValueData.sortOrder)
// //             .input('isDeleted', sql.Bit, fixedValueData.isDeleted !== undefined ? fixedValueData.isDeleted : 0)
// //             .query(`INSERT INTO S00_fixedValue (fixedValueType, name, sortOrder, isDeleted) 
// //                     VALUES (@fixedValueType, @name, @sortOrder, @isDeleted)`);
        
// //         console.log(`✅ Fixed value added successfully: ${fixedValueData.name}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in addFixedValue:', error);
// //         throw error;
// //     }
// // }

// // async function updateFixedValue(fixedValueData) {
// //     try {
// //         console.log(`✏️ Updating fixed value with ID: ${fixedValueData.id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, fixedValueData.id)
// //             .input('fixedValueType', sql.Int, fixedValueData.fixedValueType)
// //             .input('name', sql.NVarChar(200), fixedValueData.name)
// //             .input('sortOrder', sql.Int, fixedValueData.sortOrder)
// //             .input('isDeleted', sql.Bit, fixedValueData.isDeleted)
// //             .query(`UPDATE S00_fixedValue SET fixedValueType = @fixedValueType, name = @name, 
// //                     sortOrder = @sortOrder, isDeleted = @isDeleted WHERE id = @id`);
        
// //         console.log(`✅ Fixed value updated successfully: ${fixedValueData.name}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in updateFixedValue:', error);
// //         throw error;
// //     }
// // }

// // async function deleteFixedValue(id) {
// //     try {
// //         console.log(`🗑️ Deleting fixed value with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('UPDATE S00_fixedValue SET isDeleted = 1 WHERE id = @id');
        
// //         console.log(`✅ Fixed value deleted successfully: ${id}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in deleteFixedValue:', error);
// //         throw error;
// //     }
// // }

// // // ========== S00_SPName ==========
// // async function getSPName() {
// //     try {
// //         console.log('🔍 Fetching all SP names...');
// //         let pool = await getPool();
// //         const result = await pool.request().query('SELECT * FROM S00_SPName');
// //         console.log(`✅ Found ${result.recordset.length} SP names`);
// //         return result.recordset;
// //     } catch (error) {
// //         console.log('❌ Error in getSPName:', error);
// //         throw error;
// //     }
// // }

// // async function getSPNameById(id) {
// //     try {
// //         console.log(`🔍 Fetching SP name with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('SELECT * FROM S00_SPName WHERE id = @id');
        
// //         if (result.recordset.length > 0) {
// //             console.log(`✅ SP name found: ${result.recordset[0].spName}`);
// //         } else {
// //             console.log(`⚠️ SP name not found with ID: ${id}`);
// //         }
// //         return result.recordset[0];
// //     } catch (error) {
// //         console.log('❌ Error in getSPNameById:', error);
// //         throw error;
// //     }
// // }

// // async function addSPName(spNameData) {
// //     try {
// //         console.log(`🆕 Adding new SP name: ${spNameData.spName}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('subSystemId', sql.BigInt, spNameData.subSystemId)
// //             .input('componentId', sql.BigInt, spNameData.componentId)
// //             .input('tableName', sql.NVarChar(50), spNameData.tableName)
// //             .input('spType', sql.TinyInt, spNameData.spType)
// //             .input('condition', sql.NVarChar(50), spNameData.condition)
// //             .input('spName', sql.NVarChar(200), spNameData.spName)
// //             .input('manuallyChanged', sql.Bit, spNameData.manuallyChanged !== undefined ? spNameData.manuallyChanged : 0)
// //             .query(`INSERT INTO S00_SPName (subSystemId, componentId, tableName, spType, condition, spName, manuallyChanged) 
// //                     VALUES (@subSystemId, @componentId, @tableName, @spType, @condition, @spName, @manuallyChanged)`);
        
// //         console.log(`✅ SP name added successfully: ${spNameData.spName}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in addSPName:', error);
// //         throw error;
// //     }
// // }

// // async function updateSPName(spNameData) {
// //     try {
// //         console.log(`✏️ Updating SP name with ID: ${spNameData.id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, spNameData.id)
// //             .input('subSystemId', sql.BigInt, spNameData.subSystemId)
// //             .input('componentId', sql.BigInt, spNameData.componentId)
// //             .input('tableName', sql.NVarChar(50), spNameData.tableName)
// //             .input('spType', sql.TinyInt, spNameData.spType)
// //             .input('condition', sql.NVarChar(50), spNameData.condition)
// //             .input('spName', sql.NVarChar(200), spNameData.spName)
// //             .input('manuallyChanged', sql.Bit, spNameData.manuallyChanged)
// //             .query(`UPDATE S00_SPName SET subSystemId = @subSystemId, componentId = @componentId, 
// //                     tableName = @tableName, spType = @spType, condition = @condition, spName = @spName, 
// //                     manuallyChanged = @manuallyChanged WHERE id = @id`);
        
// //         console.log(`✅ SP name updated successfully: ${spNameData.spName}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in updateSPName:', error);
// //         throw error;
// //     }
// // }

// // async function deleteSPName(id) {
// //     try {
// //         console.log(`🗑️ Deleting SP name with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('DELETE FROM S00_SPName WHERE id = @id');
        
// //         console.log(`✅ SP name deleted successfully: ${id}`);
// //         return result;
// //     } catch (error) {
// //         console.log('❌ Error in deleteSPName:', error);
// //         throw error;
// //     }
// // }

// // // بستن connection pool هنگام خاتمه برنامه
// // process.on('SIGINT', async () => {
// //     if (poolPromise) {
// //         const pool = await poolPromise;
// //         await pool.close();
// //         console.log('MSSQL connection pool closed');
// //     }
// //     process.exit(0);
// // });

// // module.exports = {
// //     getPool,
// //     checkDatabaseConnection,
// //     checkConnectionWithDetails,
// //     startConnectionMonitor,
    
// //     // S00_system
// //     getSystem,
// //     getSystemById,
// //     addSystem,
// //     updateSystem,
// //     deleteSystem,
    
// //     // S00_subSystem
// //     getSubSystem,
// //     getSubSystemById,
// //     addSubSystem,
// //     updateSubSystem,
// //     deleteSubSystem,
    
// //     // S00_component
// //     getComponent,
// //     getComponentById,
// //     addComponent,
// //     updateComponent,
// //     deleteComponent,
    
// //     // S00_field
// //     getField,
// //     getFieldById,
// //     addField,
// //     updateField,
// //     deleteField,
    
// //     // S00_component_field
// //     getComponentField,
// //     getComponentFieldById,
// //     addComponentField,
// //     updateComponentField,
// //     deleteComponentField,
    
// //     // S00_baseDefinition
// //     getBaseDefinition,
// //     getBaseDefinitionById,
// //     addBaseDefinition,
// //     updateBaseDefinition,
// //     deleteBaseDefinition,
    
// //     // S00_fixedValue
// //     getFixedValue,
// //     getFixedValueById,
// //     addFixedValue,
// //     updateFixedValue,
// //     deleteFixedValue,
    
// //     // S00_SPName
// //     getSPName,
// //     getSPNameById,
// //     addSPName,
// //     updateSPName,
// //     deleteSPName
// // };


// var config = require('./dbconfig');
// var sql = require('mssql');

// // ایجاد connection pool
// let poolPromise;

// async function getPool() {
//     if (!poolPromise) {
//         poolPromise = new sql.ConnectionPool(config)
//             .connect()
//             .then(pool => {
//                 console.log('✅ Connected to MSSQL');
//                 return pool;
//             })
//             .catch(err => {
//                 console.log('❌ Database Connection Failed! Bad Config: ', err);
//                 throw err;
//             });
//     }
//     return poolPromise;
// }

// // توابع عمومی برای چک کردن اتصال
// async function checkDatabaseConnection() {
//     try {
//         let pool = await getPool();
//         const result = await pool.request().query('SELECT 1 as connectionTest');
        
//         if (result.recordset.length > 0) {
//             console.log('✅ Connection to database is successful');
//             return true;
//         } else {
//             console.log('❌ Connection test failed');
//             return false;
//         }
//     } catch (error) {
//         console.log('❌ Database connection error:', error.message);
//         return false;
//     }
// }

// async function checkConnectionWithDetails() {
//     try {
//         let pool = await getPool();
//         const result = await pool.request().query('SELECT @@VERSION as version, GETDATE() as serverTime');
        
//         console.log('✅ Database connection is active');
//         console.log('📅 Server Time:', result.recordset[0].serverTime);
//         console.log('🔧 Database Version:', result.recordset[0].version);
        
//         return {
//             connected: true,
//             serverTime: result.recordset[0].serverTime,
//             version: result.recordset[0].version
//         };
//     } catch (error) {
//         console.log('❌ Database connection failed:', error.message);
//         return {
//             connected: false,
//             error: error.message
//         };
//     }
// }

// async function startConnectionMonitor(interval = 30000) {
//     console.log('🔄 Starting database connection monitor...');
    
//     setInterval(async () => {
//         await checkDatabaseConnection();
//     }, interval);
// }

// // ========== ID Generation Functions ==========
// const generateSystemId = async (pool) => {
//     const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_system');
//     return result.recordset[0].nextId;
// };

// const generateSubSystemId = async (pool) => {
//     const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_subSystem');
//     return result.recordset[0].nextId;
// };

// const generateComponentId = async (pool) => {
//     const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_component');
//     return result.recordset[0].nextId;
// };

// const generateFieldId = async (pool) => {
//     const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_field');
//     return result.recordset[0].nextId;
// };

// const generateComponentFieldId = async (pool) => {
//     const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_component_field');
//     return result.recordset[0].nextId;
// };

// const generateBaseDefinitionId = async (pool) => {
//     const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_baseDefinition');
//     return result.recordset[0].nextId;
// };

// const generateFixedValueId = async (pool) => {
//     const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_fixedValue');
//     return result.recordset[0].nextId;
// };

// const generateSPNameId = async (pool) => {
//     const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_SPName');
//     return result.recordset[0].nextId;
// };

// // ========== S00_system ==========
// async function getSystem() {
//     try {
//         console.log('🔍 Fetching all systems...');
//         let pool = await getPool();
//         const result = await pool.request().query('SELECT * FROM S00_system WHERE isActive = 1');
//         console.log(`✅ Found ${result.recordset.length} systems`);
//         return result.recordset;
//     } catch (error) {
//         console.log('❌ Error in getSystem:', error);
//         throw error;
//     }
// }

// async function getSystemById(id) {
//     try {
//         console.log(`🔍 Fetching system with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('SELECT * FROM S00_system WHERE id = @id AND isActive = 1');
        
//         if (result.recordset.length > 0) {
//             console.log(`✅ System found: ${result.recordset[0].name}`);
//         } else {
//             console.log(`⚠️ System not found with ID: ${id}`);
//         }
//         return result.recordset[0];
//     } catch (error) {
//         console.log('❌ Error in getSystemById:', error);
//         throw error;
//     }
// }

// async function addSystem(systemData) {
//     try {
//         console.log(`🆕 Adding new system: ${systemData.name}`);
//         let pool = await getPool();

//         let id;
//         if (systemData.id) {
//             id = systemData.id;
//         } else {
//             id = await generateSystemId(pool);
//         }
        
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .input('name', sql.NVarChar(100), systemData.name)
//             .input('code', sql.NChar(3), systemData.code)
//             .input('sortOrder', sql.Int, systemData.sortOrder)
//             .input('routPath', sql.NVarChar(50), systemData.routPath)
//             .input('icon', sql.NVarChar(100), systemData.icon)
//             .input('isActive', sql.Bit, systemData.isActive !== undefined ? systemData.isActive : 1)
//             .query(`INSERT INTO S00_system (id, name, code, sortOrder, routPath, icon, isActive) 
//                     VALUES (@id, @name, @code, @sortOrder, @routPath, @icon, @isActive)`);
        
//         console.log(`✅ System added successfully: ${systemData.name} with ID: ${id}`);
//         return { ...result, generatedId: id };
//     } catch (error) {
//         console.log('❌ Error in addSystem:', error);
//         throw error;
//     }
// }

// async function updateSystem(systemData) {
//     try {
//         console.log(`✏️ Updating system with ID: ${systemData.id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, systemData.id)
//             .input('name', sql.NVarChar(100), systemData.name)
//             .input('code', sql.NChar(3), systemData.code)
//             .input('sortOrder', sql.Int, systemData.sortOrder)
//             .input('routPath', sql.NVarChar(50), systemData.routPath)
//             .input('icon', sql.NVarChar(100), systemData.icon)
//             .input('isActive', sql.Bit, systemData.isActive)
//             .query(`UPDATE S00_system SET name = @name, code = @code, sortOrder = @sortOrder, 
//                     routPath = @routPath, icon = @icon, isActive = @isActive WHERE id = @id`);
        
//         console.log(`✅ System updated successfully: ${systemData.name}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in updateSystem:', error);
//         throw error;
//     }
// }

// async function deleteSystem(id) {
//     try {
//         console.log(`🗑️ Deleting system with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('UPDATE S00_system SET isActive = 0 WHERE id = @id');
        
//         console.log(`✅ System deleted successfully: ${id}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in deleteSystem:', error);
//         throw error;
//     }
// }

// // ========== S00_subSystem ==========
// async function getSubSystem() {
//     try {
//         console.log('🔍 Fetching all subsystems...');
//         let pool = await getPool();
//         const result = await pool.request().query('SELECT * FROM S00_subSystem WHERE isActive = 1');
//         console.log(`✅ Found ${result.recordset.length} subsystems`);
//         return result.recordset;
//     } catch (error) {
//         console.log('❌ Error in getSubSystem:', error);
//         throw error;
//     }
// }

// async function getSubSystemById(id) {
//     try {
//         console.log(`🔍 Fetching subsystem with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('SELECT * FROM S00_subSystem WHERE id = @id AND isActive = 1');
        
//         if (result.recordset.length > 0) {
//             console.log(`✅ SubSystem found: ${result.recordset[0].name}`);
//         } else {
//             console.log(`⚠️ SubSystem not found with ID: ${id}`);
//         }
//         return result.recordset[0];
//     } catch (error) {
//         console.log('❌ Error in getSubSystemById:', error);
//         throw error;
//     }
// }

// async function addSubSystem(subSystemData) {
//     try {
//         console.log(`🆕 Adding new subsystem: ${subSystemData.name}`);
//         let pool = await getPool();

//         let id;
//         if (subSystemData.id) {
//             id = subSystemData.id;
//         } else {
//             id = await generateSubSystemId(pool);
//         }
        
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .input('systemId', sql.BigInt, subSystemData.systemId)
//             .input('name', sql.NVarChar(100), subSystemData.name)
//             .input('sortOrder', sql.Int, subSystemData.sortOrder)
//             .input('routPath', sql.NVarChar(50), subSystemData.routPath)
//             .input('icon', sql.NVarChar(100), subSystemData.icon)
//             .input('hasExclusiveReport', sql.Bit, subSystemData.hasExclusiveReport !== undefined ? subSystemData.hasExclusiveReport : 0)
//             .input('isActive', sql.Bit, subSystemData.isActive !== undefined ? subSystemData.isActive : 1)
//             .query(`INSERT INTO S00_subSystem (id, systemId, name, sortOrder, routPath, icon, hasExclusiveReport, isActive) 
//                     VALUES (@id, @systemId, @name, @sortOrder, @routPath, @icon, @hasExclusiveReport, @isActive)`);
        
//         console.log(`✅ SubSystem added successfully: ${subSystemData.name} with ID: ${id}`);
//         return { ...result, generatedId: id };
//     } catch (error) {
//         console.log('❌ Error in addSubSystem:', error);
//         throw error;
//     }
// }

// async function updateSubSystem(subSystemData) {
//     try {
//         console.log(`✏️ Updating subsystem with ID: ${subSystemData.id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, subSystemData.id)
//             .input('systemId', sql.BigInt, subSystemData.systemId)
//             .input('name', sql.NVarChar(100), subSystemData.name)
//             .input('sortOrder', sql.Int, subSystemData.sortOrder)
//             .input('routPath', sql.NVarChar(50), subSystemData.routPath)
//             .input('icon', sql.NVarChar(100), subSystemData.icon)
//             .input('hasExclusiveReport', sql.Bit, subSystemData.hasExclusiveReport)
//             .input('isActive', sql.Bit, subSystemData.isActive)
//             .query(`UPDATE S00_subSystem SET systemId = @systemId, name = @name, sortOrder = @sortOrder, 
//                     routPath = @routPath, icon = @icon, hasExclusiveReport = @hasExclusiveReport, 
//                     isActive = @isActive WHERE id = @id`);
        
//         console.log(`✅ SubSystem updated successfully: ${subSystemData.name}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in updateSubSystem:', error);
//         throw error;
//     }
// }

// async function deleteSubSystem(id) {
//     try {
//         console.log(`🗑️ Deleting subsystem with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('UPDATE S00_subSystem SET isActive = 0 WHERE id = @id');
        
//         console.log(`✅ SubSystem deleted successfully: ${id}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in deleteSubSystem:', error);
//         throw error;
//     }
// }

// // ========== S00_component ==========
// // async function getComponent() {
// //     try {
// //         console.log('🔍 Fetching all components...');
// //         let pool = await getPool();
// //         const result = await pool.request().query('SELECT * FROM S00_component WHERE isActive = 1');
// //         console.log(`✅ Found ${result.recordset.length} components`);
// //         return result.recordset;
// //     } catch (error) {
// //         console.log('❌ Error in getComponent:', error);
// //         throw error;
// //     }
// // }

// // async function getComponentById(id) {
// //     try {
// //         console.log(`🔍 Fetching component with ID: ${id}`);
// //         let pool = await getPool();
// //         const result = await pool.request()
// //             .input('id', sql.BigInt, id)
// //             .query('SELECT * FROM S00_component WHERE id = @id AND isActive = 1');
        
// //         if (result.recordset.length > 0) {
// //             console.log(`✅ Component found: ${result.recordset[0].componentName}`);
// //         } else {
// //             console.log(`⚠️ Component not found with ID: ${id}`);
// //         }
// //         return result.recordset[0];
// //     } catch (error) {
// //         console.log('❌ Error in getComponentById:', error);
// //         throw error;
// //     }
// // }

// // ========== S00_component ==========
// // async function getComponent() {
// //     try {
// //         console.log('🔍 Fetching all components...');
// //         let pool = await getPool();
        
// //         // استفاده از JOIN برای گرفتن نام زیرسیستم
// //         const result = await pool.request().query(`
// //             SELECT 
// //                 c.*,
// //                 s.name as subSystemName,
// //                 s.systemId,
// //                 sys.name as systemName
// //             FROM S00_component c
// //             LEFT JOIN S00_subSystem s ON c.subSystemId = s.id AND s.isActive = 1
// //             LEFT JOIN S00_system sys ON s.systemId = sys.id AND sys.isActive = 1
// //             WHERE c.isActive = 1
// //         `);
        
// //         console.log(`✅ Found ${result.recordset.length} components`);
        
// //         // لاگ اولین آیتم برای دیباگ
// //         if (result.recordset.length > 0) {
// //             console.log('📋 Sample component with joins:', result.recordset[0]);
// //         }
        
// //         return result.recordset;
// //     } catch (error) {
// //         console.log('❌ Error in getComponent:', error);
// //         throw error;
// //     }
// // }

// // ========== S00_component ==========
// async function getComponent() {
//     try {
//         console.log('🔍 Fetching all components...');
//         let pool = await getPool();
        
//         // استفاده از JOIN برای گرفتن نام زیرسیستم و والد
//         const result = await pool.request().query(`
//             SELECT 
//                 c.*,
//                 s.name as subSystemName,
//                 s.systemId,
//                 sys.name as systemName,
//                 parent.componentName as parentName
//             FROM S00_component c
//             LEFT JOIN S00_subSystem s ON c.subSystemId = s.id AND s.isActive = 1
//             LEFT JOIN S00_system sys ON s.systemId = sys.id AND sys.isActive = 1
//             LEFT JOIN S00_component parent ON c.parentId = parent.id AND parent.isActive = 1
//             WHERE c.isActive = 1
//         `);
        
//         console.log(`✅ Found ${result.recordset.length} components`);
        
//         // لاگ اولین آیتم برای دیباگ
//         if (result.recordset.length > 0) {
//             console.log('📋 Sample component with joins:', result.recordset[0]);
//         }
        
//         return result.recordset;
//     } catch (error) {
//         console.log('❌ Error in getComponent:', error);
//         throw error;
//     }
// }


// // ========== Lookup Tables برای Component Types ==========
// async function getComponentTypes() {
//     try {
//         console.log('🔍 Fetching component types...');
//         let pool = await getPool();
//         const result = await pool.request().query(`
//             SELECT 
//                 1 as id, N'فرم' as name, 1 as sortOrder
//             UNION ALL
//             SELECT 2, N'گزارش', 2
//             UNION ALL  
//             SELECT 3, N'داشبورد', 3
//             UNION ALL
//             SELECT 4, N'تنظیمات', 4
//         `);
//         console.log(`✅ Found ${result.recordset.length} component types`);
//         return result.recordset;
//     } catch (error) {
//         console.log('❌ Error in getComponentTypes:', error);
//         throw error;
//     }
// }

// // ========== Lookup برای Component Names ==========
// async function getComponentNameTypes() {
//     try {
//         console.log('🔍 Fetching component name types...');
//         let pool = await getPool();
//         const result = await pool.request().query(`
//             SELECT 
//                 1 as id, N'Grid' as name, 1 as sortOrder
//             UNION ALL
//             SELECT 2, N'Header', 2
//             UNION ALL  
//             SELECT 3, N'Menu', 3
//             UNION ALL
//             SELECT 4, N'Tab', 4
//             UNION ALL
//             SELECT 5, N'TabGrid', 5
//         `);
//         console.log(`✅ Found ${result.recordset.length} component name types`);
//         return result.recordset;
//     } catch (error) {
//         console.log('❌ Error in getComponentNameTypes:', error);
//         throw error;
//     }
// }

// // ========== دریافت Parent Components ==========
// async function getParentComponents() {
//     try {
//         console.log('🔍 Fetching parent components...');
//         let pool = await getPool();
//         const result = await pool.request().query(`
//             SELECT 
//                 id,
//                 componentName as name,
//                 caption
//             FROM S00_component 
//             WHERE isActive = 1 AND parentId IS NULL
//             ORDER BY componentName
//         `);
//         console.log(`✅ Found ${result.recordset.length} parent components`);
//         return result.recordset;
//     } catch (error) {
//         console.log('❌ Error in getParentComponents:', error);
//         throw error;
//     }
// }

// async function getComponentById(id) {
//     try {
//         console.log(`🔍 Fetching component with ID: ${id}`);
//         let pool = await getPool();
        
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query(`
//                 SELECT 
//                     c.*,
//                     s.name as subSystemName,
//                     s.systemId,
//                     sys.name as systemName
//                 FROM S00_component c
//                 LEFT JOIN S00_subSystem s ON c.subSystemId = s.id AND s.isActive = 1
//                 LEFT JOIN S00_system sys ON s.systemId = sys.id AND sys.isActive = 1
//                 WHERE c.id = @id AND c.isActive = 1
//             `);
        
//         if (result.recordset.length > 0) {
//             console.log(`✅ Component found with joins:`, result.recordset[0]);
//         } else {
//             console.log(`⚠️ Component not found with ID: ${id}`);
//         }
//         return result.recordset[0];
//     } catch (error) {
//         console.log('❌ Error in getComponentById:', error);
//         throw error;
//     }
// }

// async function addComponent(componentData) {
//     try {
//         console.log(`🆕 Adding new component: ${componentData.componentName}`);
//         let pool = await getPool();

//         let id;
//         if (componentData.id) {
//             id = componentData.id;
//         } else {
//             id = await generateComponentId(pool);
//         }
        
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .input('subSystemId', sql.BigInt, componentData.subSystemId)
//             .input('parentId', sql.BigInt, componentData.parentId)
//             .input('rootComponentId', sql.BigInt, componentData.rootComponentId)
//             .input('componentType', sql.TinyInt, componentData.componentType)
//             .input('isPartOfParent', sql.Bit, componentData.isPartOfParent !== undefined ? componentData.isPartOfParent : 0)
//             .input('updateInsteadOfInsert', sql.Bit, componentData.updateInsteadOfInsert !== undefined ? componentData.updateInsteadOfInsert : 0)
//             .input('componentName', sql.NVarChar(50), componentData.componentName)
//             .input('caption', sql.NVarChar(50), componentData.caption)
//             .input('sortOrder', sql.Int, componentData.sortOrder)
//             .input('routPath', sql.NVarChar(50), componentData.routPath)
//             .input('icon', sql.NVarChar(100), componentData.icon)
//             .input('submitAPI', sql.NVarChar(100), componentData.submitAPI)
//             .input('fetchDataAPI', sql.NVarChar(100), componentData.fetchDataAPI)
//             .input('hasAttachment', sql.Bit, componentData.hasAttachment !== undefined ? componentData.hasAttachment : 0)
//             .input('isActive', sql.Bit, componentData.isActive !== undefined ? componentData.isActive : 1)
//             .input('tableName', sql.NVarChar(50), componentData.tableName)
//             .input('extendedAttributes', sql.NVarChar(sql.MAX), componentData.extendedAttributes)
//             .input('hasExclusiveReport', sql.Bit, componentData.hasExclusiveReport !== undefined ? componentData.hasExclusiveReport : 0)
//             .input('targetPageType', sql.NVarChar(50), componentData.targetPageType)
//             .input('isDynamic', sql.Bit, componentData.isDynamic !== undefined ? componentData.isDynamic : 1)
//             .query(`INSERT INTO S00_component (id, subSystemId, parentId, rootComponentId, componentType, isPartOfParent, 
//                     updateInsteadOfInsert, componentName, caption, sortOrder, routPath, icon, submitAPI, fetchDataAPI, 
//                     hasAttachment, isActive, tableName, extendedAttributes, hasExclusiveReport, targetPageType, isDynamic) 
//                     VALUES (@id, @subSystemId, @parentId, @rootComponentId, @componentType, @isPartOfParent, 
//                     @updateInsteadOfInsert, @componentName, @caption, @sortOrder, @routPath, @icon, @submitAPI, @fetchDataAPI, 
//                     @hasAttachment, @isActive, @tableName, @extendedAttributes, @hasExclusiveReport, @targetPageType, @isDynamic)`);
        
//         console.log(`✅ Component added successfully: ${componentData.componentName} with ID: ${id}`);
//         return { ...result, generatedId: id };
//     } catch (error) {
//         console.log('❌ Error in addComponent:', error);
//         throw error;
//     }
// }

// async function updateComponent(componentData) {
//     try {
//         console.log(`✏️ Updating component with ID: ${componentData.id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, componentData.id)
//             .input('subSystemId', sql.BigInt, componentData.subSystemId)
//             .input('parentId', sql.BigInt, componentData.parentId)
//             .input('rootComponentId', sql.BigInt, componentData.rootComponentId)
//             .input('componentType', sql.TinyInt, componentData.componentType)
//             .input('isPartOfParent', sql.Bit, componentData.isPartOfParent)
//             .input('updateInsteadOfInsert', sql.Bit, componentData.updateInsteadOfInsert)
//             .input('componentName', sql.NVarChar(50), componentData.componentName)
//             .input('caption', sql.NVarChar(50), componentData.caption)
//             .input('sortOrder', sql.Int, componentData.sortOrder)
//             .input('routPath', sql.NVarChar(50), componentData.routPath)
//             .input('icon', sql.NVarChar(100), componentData.icon)
//             .input('submitAPI', sql.NVarChar(100), componentData.submitAPI)
//             .input('fetchDataAPI', sql.NVarChar(100), componentData.fetchDataAPI)
//             .input('hasAttachment', sql.Bit, componentData.hasAttachment)
//             .input('isActive', sql.Bit, componentData.isActive)
//             .input('tableName', sql.NVarChar(50), componentData.tableName)
//             .input('extendedAttributes', sql.NVarChar(sql.MAX), componentData.extendedAttributes)
//             .input('hasExclusiveReport', sql.Bit, componentData.hasExclusiveReport)
//             .input('targetPageType', sql.NVarChar(50), componentData.targetPageType)
//             .input('isDynamic', sql.Bit, componentData.isDynamic)
//             .query(`UPDATE S00_component SET subSystemId = @subSystemId, parentId = @parentId, rootComponentId = @rootComponentId, 
//                     componentType = @componentType, isPartOfParent = @isPartOfParent, updateInsteadOfInsert = @updateInsteadOfInsert, 
//                     componentName = @componentName, caption = @caption, sortOrder = @sortOrder, routPath = @routPath, icon = @icon, 
//                     submitAPI = @submitAPI, fetchDataAPI = @fetchDataAPI, hasAttachment = @hasAttachment, isActive = @isActive, 
//                     tableName = @tableName, extendedAttributes = @extendedAttributes, hasExclusiveReport = @hasExclusiveReport, 
//                     targetPageType = @targetPageType, isDynamic = @isDynamic WHERE id = @id`);
        
//         console.log(`✅ Component updated successfully: ${componentData.componentName}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in updateComponent:', error);
//         throw error;
//     }
// }

// async function deleteComponent(id) {
//     try {
//         console.log(`🗑️ Deleting component with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('UPDATE S00_component SET isActive = 0 WHERE id = @id');
        
//         console.log(`✅ Component deleted successfully: ${id}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in deleteComponent:', error);
//         throw error;
//     }
// }

// // ========== S00_field ==========
// async function getField() {
//     try {
//         console.log('🔍 Fetching all fields...');
//         let pool = await getPool();
//         const result = await pool.request().query('SELECT * FROM S00_field WHERE isActive = 1');
//         console.log(`✅ Found ${result.recordset.length} fields`);
//         return result.recordset;
//     } catch (error) {
//         console.log('❌ Error in getField:', error);
//         throw error;
//     }
// }

// async function getFieldById(id) {
//     try {
//         console.log(`🔍 Fetching field with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('SELECT * FROM S00_field WHERE id = @id AND isActive = 1');
        
//         if (result.recordset.length > 0) {
//             console.log(`✅ Field found: ${result.recordset[0].fieldName}`);
//         } else {
//             console.log(`⚠️ Field not found with ID: ${id}`);
//         }
//         return result.recordset[0];
//     } catch (error) {
//         console.log('❌ Error in getFieldById:', error);
//         throw error;
//     }
// }

// async function addField(fieldData) {
//     try {
//         console.log(`🆕 Adding new field: ${fieldData.fieldName}`);
//         let pool = await getPool();

//         let id;
//         if (fieldData.id) {
//             id = fieldData.id;
//         } else {
//             id = await generateFieldId(pool);
//         }
        
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .input('tableName', sql.NVarChar(50), fieldData.tableName)
//             .input('fieldName', sql.NVarChar(50), fieldData.fieldName)
//             .input('isPK', sql.Bit, fieldData.isPK !== undefined ? fieldData.isPK : 0)
//             .input('aliasName', sql.NVarChar(101), fieldData.aliasName)
//             .input('dataType', sql.NVarChar(50), fieldData.dataType)
//             .input('maxLen', sql.Int, fieldData.maxLen)
//             .input('minLen', sql.Int, fieldData.minLen)
//             .input('isNullable', sql.Bit, fieldData.isNullable !== undefined ? fieldData.isNullable : 1)
//             .input('description', sql.NVarChar(200), fieldData.description)
//             .input('sortOrder', sql.Int, fieldData.sortOrder)
//             .input('defaultValue', sql.NVarChar(50), fieldData.defaultValue)
//             .input('isActive', sql.Bit, fieldData.isActive !== undefined ? fieldData.isActive : 1)
//             .query(`INSERT INTO S00_field (id, tableName, fieldName, isPK, aliasName, dataType, maxLen, minLen, 
//                     isNullable, description, sortOrder, defaultValue, isActive) 
//                     VALUES (@id, @tableName, @fieldName, @isPK, @aliasName, @dataType, @maxLen, @minLen, 
//                     @isNullable, @description, @sortOrder, @defaultValue, @isActive)`);
        
//         console.log(`✅ Field added successfully: ${fieldData.fieldName} with ID: ${id}`);
//         return { ...result, generatedId: id };
//     } catch (error) {
//         console.log('❌ Error in addField:', error);
//         throw error;
//     }
// }

// async function updateField(fieldData) {
//     try {
//         console.log(`✏️ Updating field with ID: ${fieldData.id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, fieldData.id)
//             .input('tableName', sql.NVarChar(50), fieldData.tableName)
//             .input('fieldName', sql.NVarChar(50), fieldData.fieldName)
//             .input('isPK', sql.Bit, fieldData.isPK)
//             .input('aliasName', sql.NVarChar(101), fieldData.aliasName)
//             .input('dataType', sql.NVarChar(50), fieldData.dataType)
//             .input('maxLen', sql.Int, fieldData.maxLen)
//             .input('minLen', sql.Int, fieldData.minLen)
//             .input('isNullable', sql.Bit, fieldData.isNullable)
//             .input('description', sql.NVarChar(200), fieldData.description)
//             .input('sortOrder', sql.Int, fieldData.sortOrder)
//             .input('defaultValue', sql.NVarChar(50), fieldData.defaultValue)
//             .input('isActive', sql.Bit, fieldData.isActive)
//             .query(`UPDATE S00_field SET tableName = @tableName, fieldName = @fieldName, isPK = @isPK, 
//                     aliasName = @aliasName, dataType = @dataType, maxLen = @maxLen, minLen = @minLen, 
//                     isNullable = @isNullable, description = @description, sortOrder = @sortOrder, 
//                     defaultValue = @defaultValue, isActive = @isActive WHERE id = @id`);
        
//         console.log(`✅ Field updated successfully: ${fieldData.fieldName}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in updateField:', error);
//         throw error;
//     }
// }

// async function deleteField(id) {
//     try {
//         console.log(`🗑️ Deleting field with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('UPDATE S00_field SET isActive = 0 WHERE id = @id');
        
//         console.log(`✅ Field deleted successfully: ${id}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in deleteField:', error);
//         throw error;
//     }
// }

// // ========== S00_component_field ==========
// async function getComponentField() {
//     try {
//         console.log('🔍 Fetching all component fields...');
//         let pool = await getPool();
//         const result = await pool.request().query('SELECT * FROM S00_component_field WHERE isActive = 1');
//         console.log(`✅ Found ${result.recordset.length} component fields`);
//         return result.recordset;
//     } catch (error) {
//         console.log('❌ Error in getComponentField:', error);
//         throw error;
//     }
// }

// async function getComponentFieldById(id) {
//     try {
//         console.log(`🔍 Fetching component field with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('SELECT * FROM S00_component_field WHERE id = @id AND isActive = 1');
        
//         if (result.recordset.length > 0) {
//             console.log(`✅ Component field found with ID: ${id}`);
//         } else {
//             console.log(`⚠️ Component field not found with ID: ${id}`);
//         }
//         return result.recordset[0];
//     } catch (error) {
//         console.log('❌ Error in getComponentFieldById:', error);
//         throw error;
//     }
// }

// async function addComponentField(componentFieldData) {
//     try {
//         console.log(`🆕 Adding new component field`);
//         let pool = await getPool();

//         let id;
//         if (componentFieldData.id) {
//             id = componentFieldData.id;
//         } else {
//             id = await generateComponentFieldId(pool);
//         }
        
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .input('subSystemId', sql.BigInt, componentFieldData.subSystemId)
//             .input('componentId', sql.BigInt, componentFieldData.componentId)
//             .input('fieldId', sql.BigInt, componentFieldData.fieldId)
//             .input('aliasName', sql.NVarChar(101), componentFieldData.aliasName)
//             .input('baseTypeCode', sql.Int, componentFieldData.baseTypeCode)
//             .input('sortOrder', sql.Int, componentFieldData.sortOrder)
//             .input('caption', sql.NVarChar(100), componentFieldData.caption)
//             .input('description', sql.NVarChar(200), componentFieldData.description)
//             .input('isReadOnly', sql.Bit, componentFieldData.isReadOnly !== undefined ? componentFieldData.isReadOnly : 0)
//             .input('isEnabled', sql.Bit, componentFieldData.isEnabled !== undefined ? componentFieldData.isEnabled : 1)
//             .input('neverVisible', sql.Bit, componentFieldData.neverVisible !== undefined ? componentFieldData.neverVisible : 0)
//             .input('isVisible', sql.Bit, componentFieldData.isVisible !== undefined ? componentFieldData.isVisible : 1)
//             .input('isVisibleInGrid', sql.Bit, componentFieldData.isVisibleInGrid !== undefined ? componentFieldData.isVisibleInGrid : 1)
//             .input('isMandatory', sql.Bit, componentFieldData.isMandatory !== undefined ? componentFieldData.isMandatory : 1)
//             .input('isUnique', sql.Bit, componentFieldData.isUnique !== undefined ? componentFieldData.isUnique : 1)
//             .input('uniquenessCheckAPI', sql.NVarChar(sql.MAX), componentFieldData.uniquenessCheckAPI)
//             .input('needToValidate', sql.Bit, componentFieldData.needToValidate !== undefined ? componentFieldData.needToValidate : 1)
//             .input('validationRule', sql.NVarChar(50), componentFieldData.validationRule)
//             .input('useInSaveMethod', sql.Bit, componentFieldData.useInSaveMethod !== undefined ? componentFieldData.useInSaveMethod : 1)
//             .input('useInOrderBy', sql.Bit, componentFieldData.useInOrderBy !== undefined ? componentFieldData.useInOrderBy : 0)
//             .input('fetchDataAPI', sql.NVarChar(sql.MAX), componentFieldData.fetchDataAPI)
//             .input('masterFieldId', sql.BigInt, componentFieldData.masterFieldId)
//             .input('uiComponentType', sql.NVarChar(50), componentFieldData.uiComponentType)
//             .input('isActive', sql.Bit, componentFieldData.isActive !== undefined ? componentFieldData.isActive : 1)
//             .input('attachedField', sql.NVarChar(150), componentFieldData.attachedField)
//             .input('fetchDataCondition', sql.NVarChar(sql.MAX), componentFieldData.fetchDataCondition)
//             .input('fieldType', sql.TinyInt, componentFieldData.fieldType)
//             .input('isFullLength', sql.Bit, componentFieldData.isFullLength !== undefined ? componentFieldData.isFullLength : 0)
//             .input('fieldSum', sql.Int, componentFieldData.fieldSum)
//             .query(`INSERT INTO S00_component_field (id, subSystemId, componentId, fieldId, aliasName, baseTypeCode, sortOrder, 
//                     caption, description, isReadOnly, isEnabled, neverVisible, isVisible, isVisibleInGrid, isMandatory, 
//                     isUnique, uniquenessCheckAPI, needToValidate, validationRule, useInSaveMethod, useInOrderBy, 
//                     fetchDataAPI, masterFieldId, uiComponentType, isActive, attachedField, fetchDataCondition, 
//                     fieldType, isFullLength, fieldSum) 
//                     VALUES (@id, @subSystemId, @componentId, @fieldId, @aliasName, @baseTypeCode, @sortOrder, 
//                     @caption, @description, @isReadOnly, @isEnabled, @neverVisible, @isVisible, @isVisibleInGrid, 
//                     @isMandatory, @isUnique, @uniquenessCheckAPI, @needToValidate, @validationRule, @useInSaveMethod, 
//                     @useInOrderBy, @fetchDataAPI, @masterFieldId, @uiComponentType, @isActive, @attachedField, 
//                     @fetchDataCondition, @fieldType, @isFullLength, @fieldSum)`);
        
//         console.log(`✅ Component field added successfully with ID: ${id}`);
//         return { ...result, generatedId: id };
//     } catch (error) {
//         console.log('❌ Error in addComponentField:', error);
//         throw error;
//     }
// }

// async function updateComponentField(componentFieldData) {
//     try {
//         console.log(`✏️ Updating component field with ID: ${componentFieldData.id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, componentFieldData.id)
//             .input('subSystemId', sql.BigInt, componentFieldData.subSystemId)
//             .input('componentId', sql.BigInt, componentFieldData.componentId)
//             .input('fieldId', sql.BigInt, componentFieldData.fieldId)
//             .input('aliasName', sql.NVarChar(101), componentFieldData.aliasName)
//             .input('baseTypeCode', sql.Int, componentFieldData.baseTypeCode)
//             .input('sortOrder', sql.Int, componentFieldData.sortOrder)
//             .input('caption', sql.NVarChar(100), componentFieldData.caption)
//             .input('description', sql.NVarChar(200), componentFieldData.description)
//             .input('isReadOnly', sql.Bit, componentFieldData.isReadOnly)
//             .input('isEnabled', sql.Bit, componentFieldData.isEnabled)
//             .input('neverVisible', sql.Bit, componentFieldData.neverVisible)
//             .input('isVisible', sql.Bit, componentFieldData.isVisible)
//             .input('isVisibleInGrid', sql.Bit, componentFieldData.isVisibleInGrid)
//             .input('isMandatory', sql.Bit, componentFieldData.isMandatory)
//             .input('isUnique', sql.Bit, componentFieldData.isUnique)
//             .input('uniquenessCheckAPI', sql.NVarChar(sql.MAX), componentFieldData.uniquenessCheckAPI)
//             .input('needToValidate', sql.Bit, componentFieldData.needToValidate)
//             .input('validationRule', sql.NVarChar(50), componentFieldData.validationRule)
//             .input('useInSaveMethod', sql.Bit, componentFieldData.useInSaveMethod)
//             .input('useInOrderBy', sql.Bit, componentFieldData.useInOrderBy)
//             .input('fetchDataAPI', sql.NVarChar(sql.MAX), componentFieldData.fetchDataAPI)
//             .input('masterFieldId', sql.BigInt, componentFieldData.masterFieldId)
//             .input('uiComponentType', sql.NVarChar(50), componentFieldData.uiComponentType)
//             .input('isActive', sql.Bit, componentFieldData.isActive)
//             .input('attachedField', sql.NVarChar(150), componentFieldData.attachedField)
//             .input('fetchDataCondition', sql.NVarChar(sql.MAX), componentFieldData.fetchDataCondition)
//             .input('fieldType', sql.TinyInt, componentFieldData.fieldType)
//             .input('isFullLength', sql.Bit, componentFieldData.isFullLength)
//             .input('fieldSum', sql.Int, componentFieldData.fieldSum)
//             .query(`UPDATE S00_component_field SET subSystemId = @subSystemId, componentId = @componentId, 
//                     fieldId = @fieldId, aliasName = @aliasName, baseTypeCode = @baseTypeCode, sortOrder = @sortOrder, 
//                     caption = @caption, description = @description, isReadOnly = @isReadOnly, isEnabled = @isEnabled, 
//                     neverVisible = @neverVisible, isVisible = @isVisible, isVisibleInGrid = @isVisibleInGrid, 
//                     isMandatory = @isMandatory, isUnique = @isUnique, uniquenessCheckAPI = @uniquenessCheckAPI, 
//                     needToValidate = @needToValidate, validationRule = @validationRule, useInSaveMethod = @useInSaveMethod, 
//                     useInOrderBy = @useInOrderBy, fetchDataAPI = @fetchDataAPI, masterFieldId = @masterFieldId, 
//                     uiComponentType = @uiComponentType, isActive = @isActive, attachedField = @attachedField, 
//                     fetchDataCondition = @fetchDataCondition, fieldType = @fieldType, isFullLength = @isFullLength, 
//                     fieldSum = @fieldSum WHERE id = @id`);
        
//         console.log(`✅ Component field updated successfully: ${componentFieldData.id}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in updateComponentField:', error);
//         throw error;
//     }
// }

// async function deleteComponentField(id) {
//     try {
//         console.log(`🗑️ Deleting component field with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('UPDATE S00_component_field SET isActive = 0 WHERE id = @id');
        
//         console.log(`✅ Component field deleted successfully: ${id}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in deleteComponentField:', error);
//         throw error;
//     }
// }

// // ========== S00_baseDefinition ==========
// async function getBaseDefinition() {
//     try {
//         console.log('🔍 Fetching all base definitions...');
//         let pool = await getPool();
//         const result = await pool.request().query('SELECT * FROM S00_baseDefinition WHERE isDeleted = 0');
//         console.log(`✅ Found ${result.recordset.length} base definitions`);
//         return result.recordset;
//     } catch (error) {
//         console.log('❌ Error in getBaseDefinition:', error);
//         throw error;
//     }
// }

// async function getBaseDefinitionById(id) {
//     try {
//         console.log(`🔍 Fetching base definition with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('SELECT * FROM S00_baseDefinition WHERE id = @id AND isDeleted = 0');
        
//         if (result.recordset.length > 0) {
//             console.log(`✅ Base definition found: ${result.recordset[0].name}`);
//         } else {
//             console.log(`⚠️ Base definition not found with ID: ${id}`);
//         }
//         return result.recordset[0];
//     } catch (error) {
//         console.log('❌ Error in getBaseDefinitionById:', error);
//         throw error;
//     }
// }

// async function addBaseDefinition(baseDefinitionData) {
//     try {
//         console.log(`🆕 Adding new base definition: ${baseDefinitionData.name}`);
//         let pool = await getPool();

//         let id;
//         if (baseDefinitionData.id) {
//             id = baseDefinitionData.id;
//         } else {
//             id = await generateBaseDefinitionId(pool);
//         }
        
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .input('baseDefinitionType', sql.Int, baseDefinitionData.baseDefinitionType)
//             .input('name', sql.NVarChar(200), baseDefinitionData.name)
//             .input('sortOrder', sql.Int, baseDefinitionData.sortOrder)
//             .input('isDeleted', sql.Bit, baseDefinitionData.isDeleted !== undefined ? baseDefinitionData.isDeleted : 0)
//             .query(`INSERT INTO S00_baseDefinition (id, baseDefinitionType, name, sortOrder, isDeleted) 
//                     VALUES (@id, @baseDefinitionType, @name, @sortOrder, @isDeleted)`);
        
//         console.log(`✅ Base definition added successfully: ${baseDefinitionData.name} with ID: ${id}`);
//         return { ...result, generatedId: id };
//     } catch (error) {
//         console.log('❌ Error in addBaseDefinition:', error);
//         throw error;
//     }
// }

// async function updateBaseDefinition(baseDefinitionData) {
//     try {
//         console.log(`✏️ Updating base definition with ID: ${baseDefinitionData.id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, baseDefinitionData.id)
//             .input('baseDefinitionType', sql.Int, baseDefinitionData.baseDefinitionType)
//             .input('name', sql.NVarChar(200), baseDefinitionData.name)
//             .input('sortOrder', sql.Int, baseDefinitionData.sortOrder)
//             .input('isDeleted', sql.Bit, baseDefinitionData.isDeleted)
//             .query(`UPDATE S00_baseDefinition SET baseDefinitionType = @baseDefinitionType, name = @name, 
//                     sortOrder = @sortOrder, isDeleted = @isDeleted WHERE id = @id`);
        
//         console.log(`✅ Base definition updated successfully: ${baseDefinitionData.name}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in updateBaseDefinition:', error);
//         throw error;
//     }
// }

// async function deleteBaseDefinition(id) {
//     try {
//         console.log(`🗑️ Deleting base definition with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('UPDATE S00_baseDefinition SET isDeleted = 1 WHERE id = @id');
        
//         console.log(`✅ Base definition deleted successfully: ${id}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in deleteBaseDefinition:', error);
//         throw error;
//     }
// }

// // ========== S00_fixedValue ==========
// async function getFixedValue() {
//     try {
//         console.log('🔍 Fetching all fixed values...');
//         let pool = await getPool();
//         const result = await pool.request().query('SELECT * FROM S00_fixedValue WHERE isDeleted = 0');
//         console.log(`✅ Found ${result.recordset.length} fixed values`);
//         return result.recordset;
//     } catch (error) {
//         console.log('❌ Error in getFixedValue:', error);
//         throw error;
//     }
// }

// async function getFixedValueById(id) {
//     try {
//         console.log(`🔍 Fetching fixed value with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('SELECT * FROM S00_fixedValue WHERE id = @id AND isDeleted = 0');
        
//         if (result.recordset.length > 0) {
//             console.log(`✅ Fixed value found: ${result.recordset[0].name}`);
//         } else {
//             console.log(`⚠️ Fixed value not found with ID: ${id}`);
//         }
//         return result.recordset[0];
//     } catch (error) {
//         console.log('❌ Error in getFixedValueById:', error);
//         throw error;
//     }
// }

// async function addFixedValue(fixedValueData) {
//     try {
//         console.log(`🆕 Adding new fixed value: ${fixedValueData.name}`);
//         let pool = await getPool();

//         let id;
//         if (fixedValueData.id) {
//             id = fixedValueData.id;
//         } else {
//             id = await generateFixedValueId(pool);
//         }
        
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .input('fixedValueType', sql.Int, fixedValueData.fixedValueType)
//             .input('name', sql.NVarChar(200), fixedValueData.name)
//             .input('sortOrder', sql.Int, fixedValueData.sortOrder)
//             .input('isDeleted', sql.Bit, fixedValueData.isDeleted !== undefined ? fixedValueData.isDeleted : 0)
//             .query(`INSERT INTO S00_fixedValue (id, fixedValueType, name, sortOrder, isDeleted) 
//                     VALUES (@id, @fixedValueType, @name, @sortOrder, @isDeleted)`);
        
//         console.log(`✅ Fixed value added successfully: ${fixedValueData.name} with ID: ${id}`);
//         return { ...result, generatedId: id };
//     } catch (error) {
//         console.log('❌ Error in addFixedValue:', error);
//         throw error;
//     }
// }

// async function updateFixedValue(fixedValueData) {
//     try {
//         console.log(`✏️ Updating fixed value with ID: ${fixedValueData.id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, fixedValueData.id)
//             .input('fixedValueType', sql.Int, fixedValueData.fixedValueType)
//             .input('name', sql.NVarChar(200), fixedValueData.name)
//             .input('sortOrder', sql.Int, fixedValueData.sortOrder)
//             .input('isDeleted', sql.Bit, fixedValueData.isDeleted)
//             .query(`UPDATE S00_fixedValue SET fixedValueType = @fixedValueType, name = @name, 
//                     sortOrder = @sortOrder, isDeleted = @isDeleted WHERE id = @id`);
        
//         console.log(`✅ Fixed value updated successfully: ${fixedValueData.name}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in updateFixedValue:', error);
//         throw error;
//     }
// }

// async function deleteFixedValue(id) {
//     try {
//         console.log(`🗑️ Deleting fixed value with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('UPDATE S00_fixedValue SET isDeleted = 1 WHERE id = @id');
        
//         console.log(`✅ Fixed value deleted successfully: ${id}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in deleteFixedValue:', error);
//         throw error;
//     }
// }

// // ========== S00_SPName ==========
// async function getSPName() {
//     try {
//         console.log('🔍 Fetching all SP names...');
//         let pool = await getPool();
//         const result = await pool.request().query('SELECT * FROM S00_SPName');
//         console.log(`✅ Found ${result.recordset.length} SP names`);
//         return result.recordset;
//     } catch (error) {
//         console.log('❌ Error in getSPName:', error);
//         throw error;
//     }
// }

// async function getSPNameById(id) {
//     try {
//         console.log(`🔍 Fetching SP name with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('SELECT * FROM S00_SPName WHERE id = @id');
        
//         if (result.recordset.length > 0) {
//             console.log(`✅ SP name found: ${result.recordset[0].spName}`);
//         } else {
//             console.log(`⚠️ SP name not found with ID: ${id}`);
//         }
//         return result.recordset[0];
//     } catch (error) {
//         console.log('❌ Error in getSPNameById:', error);
//         throw error;
//     }
// }

// async function addSPName(spNameData) {
//     try {
//         console.log(`🆕 Adding new SP name: ${spNameData.spName}`);
//         let pool = await getPool();

//         let id;
//         if (spNameData.id) {
//             id = spNameData.id;
//         } else {
//             id = await generateSPNameId(pool);
//         }
        
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .input('subSystemId', sql.BigInt, spNameData.subSystemId)
//             .input('componentId', sql.BigInt, spNameData.componentId)
//             .input('tableName', sql.NVarChar(50), spNameData.tableName)
//             .input('spType', sql.TinyInt, spNameData.spType)
//             .input('condition', sql.NVarChar(50), spNameData.condition)
//             .input('spName', sql.NVarChar(200), spNameData.spName)
//             .input('manuallyChanged', sql.Bit, spNameData.manuallyChanged !== undefined ? spNameData.manuallyChanged : 0)
//             .query(`INSERT INTO S00_SPName (id, subSystemId, componentId, tableName, spType, condition, spName, manuallyChanged) 
//                     VALUES (@id, @subSystemId, @componentId, @tableName, @spType, @condition, @spName, @manuallyChanged)`);
        
//         console.log(`✅ SP name added successfully: ${spNameData.spName} with ID: ${id}`);
//         return { ...result, generatedId: id };
//     } catch (error) {
//         console.log('❌ Error in addSPName:', error);
//         throw error;
//     }
// }

// async function updateSPName(spNameData) {
//     try {
//         console.log(`✏️ Updating SP name with ID: ${spNameData.id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, spNameData.id)
//             .input('subSystemId', sql.BigInt, spNameData.subSystemId)
//             .input('componentId', sql.BigInt, spNameData.componentId)
//             .input('tableName', sql.NVarChar(50), spNameData.tableName)
//             .input('spType', sql.TinyInt, spNameData.spType)
//             .input('condition', sql.NVarChar(50), spNameData.condition)
//             .input('spName', sql.NVarChar(200), spNameData.spName)
//             .input('manuallyChanged', sql.Bit, spNameData.manuallyChanged)
//             .query(`UPDATE S00_SPName SET subSystemId = @subSystemId, componentId = @componentId, 
//                     tableName = @tableName, spType = @spType, condition = @condition, spName = @spName, 
//                     manuallyChanged = @manuallyChanged WHERE id = @id`);
        
//         console.log(`✅ SP name updated successfully: ${spNameData.spName}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in updateSPName:', error);
//         throw error;
//     }
// }

// async function deleteSPName(id) {
//     try {
//         console.log(`🗑️ Deleting SP name with ID: ${id}`);
//         let pool = await getPool();
//         const result = await pool.request()
//             .input('id', sql.BigInt, id)
//             .query('DELETE FROM S00_SPName WHERE id = @id');
        
//         console.log(`✅ SP name deleted successfully: ${id}`);
//         return result;
//     } catch (error) {
//         console.log('❌ Error in deleteSPName:', error);
//         throw error;
//     }
// }

// // بستن connection pool هنگام خاتمه برنامه
// process.on('SIGINT', async () => {
//     if (poolPromise) {
//         const pool = await poolPromise;
//         await pool.close();
//         console.log('MSSQL connection pool closed');
//     }
//     process.exit(0);
// });

// module.exports = {
//     getPool,
//     checkDatabaseConnection,
//     checkConnectionWithDetails,
//     startConnectionMonitor,
    
//     // ID Generation functions
//     generateSystemId,
//     generateSubSystemId,
//     generateComponentId,
//     generateFieldId,
//     generateComponentFieldId,
//     generateBaseDefinitionId,
//     generateFixedValueId,
//     generateSPNameId,
    
//     // S00_system
//     getSystem,
//     getSystemById,
//     addSystem,
//     updateSystem,
//     deleteSystem,
    
//     // S00_subSystem
//     getSubSystem,
//     getSubSystemById,
//     addSubSystem,
//     updateSubSystem,
//     deleteSubSystem,
    
//     // S00_component
//     getComponent,
//     getComponentById,
//     addComponent,
//     updateComponent,
//     deleteComponent,
    
//     // S00_field
//     getField,
//     getFieldById,
//     addField,
//     updateField,
//     deleteField,
    
//     // S00_component_field
//     getComponentField,
//     getComponentFieldById,
//     addComponentField,
//     updateComponentField,
//     deleteComponentField,
    
//     // S00_baseDefinition
//     getBaseDefinition,
//     getBaseDefinitionById,
//     addBaseDefinition,
//     updateBaseDefinition,
//     deleteBaseDefinition,
    
//     // S00_fixedValue
//     getFixedValue,
//     getFixedValueById,
//     addFixedValue,
//     updateFixedValue,
//     deleteFixedValue,
    
//     // S00_SPName
//     getSPName,
//     getSPNameById,
//     addSPName,
//     updateSPName,
//     deleteSPName,



//     getComponentTypes,
//     getComponentNameTypes,
//     getParentComponents,
// };


// dboperation.js - کامل با bulk insert
var config = require('./dbconfig');
var sql = require('mssql');

// ایجاد connection pool
let poolPromise;

async function getPool() {
    if (!poolPromise) {
        poolPromise = new sql.ConnectionPool(config)
            .connect()
            .then(pool => {
                console.log('✅ Connected to MSSQL');
                return pool;
            })
            .catch(err => {
                console.log('❌ Database Connection Failed! Bad Config: ', err);
                throw err;
            });
    }
    return poolPromise;
}

// توابع عمومی برای چک کردن اتصال
async function checkDatabaseConnection() {
    try {
        let pool = await getPool();
        const result = await pool.request().query('SELECT 1 as connectionTest');
        
        if (result.recordset.length > 0) {
            console.log('✅ Connection to database is successful');
            return true;
        } else {
            console.log('❌ Connection test failed');
            return false;
        }
    } catch (error) {
        console.log('❌ Database connection error:', error.message);
        return false;
    }
}

async function checkConnectionWithDetails() {
    try {
        let pool = await getPool();
        const result = await pool.request().query('SELECT @@VERSION as version, GETDATE() as serverTime');
        
        console.log('✅ Database connection is active');
        console.log('📅 Server Time:', result.recordset[0].serverTime);
        console.log('🔧 Database Version:', result.recordset[0].version);
        
        return {
            connected: true,
            serverTime: result.recordset[0].serverTime,
            version: result.recordset[0].version
        };
    } catch (error) {
        console.log('❌ Database connection failed:', error.message);
        return {
            connected: false,
            error: error.message
        };
    }
}

async function startConnectionMonitor(interval = 30000) {
    console.log('🔄 Starting database connection monitor...');
    
    setInterval(async () => {
        await checkDatabaseConnection();
    }, interval);
}

// ========== ID Generation Functions ==========
const generateSystemId = async (pool) => {
    const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_system');
    return result.recordset[0].nextId;
};

const generateSubSystemId = async (pool) => {
    const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_subSystem');
    return result.recordset[0].nextId;
};

const generateComponentId = async (pool) => {
    const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_component');
    return result.recordset[0].nextId;
};

const generateFieldId = async (pool) => {
    const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_field');
    return result.recordset[0].nextId;
};

const generateComponentFieldId = async (pool) => {
    const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_component_field');
    return result.recordset[0].nextId;
};

const generateBaseDefinitionId = async (pool) => {
    const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_baseDefinition');
    return result.recordset[0].nextId;
};

const generateFixedValueId = async (pool) => {
    const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_fixedValue');
    return result.recordset[0].nextId;
};

const generateSPNameId = async (pool) => {
    const result = await pool.request().query('SELECT ISNULL(MAX(id), 0) + 1 as nextId FROM S00_SPName');
    return result.recordset[0].nextId;
};

// ========== توابع کمکی برای Bulk Insert ==========
function convertComponentTypeToNumber(componentType) {
    const typeMap = {
        'فرم': 1,
        'گزارش': 2,
        'داشبورد': 3,
        'تنظیمات': 4,
        'لیست': 5,
        'Grid': 1,
        'Header': 1,
        'Menu': 1,
        'Tab': 1,
        'TabGrid': 1,
        'Form': 1,
        'Report': 2,
        'Dashboard': 3
    };
    return typeMap[componentType] || 1;
}

function convertToBoolean(value) {
    if (value === 'بله' || value === 'true' || value === true || value === 1) return true;
    if (value === 'خیر' || value === 'false' || value === false || value === 0) return false;
    return false;
}

// ========== Bulk Insert برای کامپوننت‌ها ==========
async function bulkInsertComponents(componentsData) {
    const transaction = new sql.Transaction(await getPool());
    
    try {
        await transaction.begin();
        console.log('🔄 Starting bulk insert transaction for components');
        console.log(`📥 Processing ${componentsData.length} components`);

        const results = {
            success: 0,
            failed: 0,
            errors: [],
            insertedIds: []
        };

        for (const [index, componentData] of componentsData.entries()) {
            try {
                // پیدا کردن subSystemId بر اساس نام زیرسیستم
                let subSystemId = null;
                if (componentData.subSystemName) {
                    const subSystemResult = await transaction.request()
                        .input('name', sql.NVarChar(100), componentData.subSystemName)
                        .query('SELECT id FROM S00_subSystem WHERE name = @name AND isActive = 1');
                    
                    if (subSystemResult.recordset.length > 0) {
                        subSystemId = subSystemResult.recordset[0].id;
                    } else {
                        throw new Error(`زیرسیستم با نام "${componentData.subSystemName}" یافت نشد`);
                    }
                }

                // تبدیل نوع کامپوننت از متن به عدد
                const componentType = convertComponentTypeToNumber(componentData.componentType);

                // بررسی وجود کامپوننت با همین نام
                const existingComponent = await transaction.request()
                    .input('componentName', sql.NVarChar(50), componentData.componentName)
                    .query('SELECT id FROM S00_component WHERE componentName = @componentName AND isActive = 1');

                let result;
                const newId = await generateComponentId(await getPool());
                
                if (existingComponent.recordset.length > 0) {
                    // Update existing component
                    console.log(`🔄 Updating existing component: ${componentData.componentName}`);
                    result = await transaction.request()
                        .input('id', sql.BigInt, existingComponent.recordset[0].id)
                        .input('subSystemId', sql.BigInt, subSystemId)
                        .input('componentName', sql.NVarChar(50), componentData.componentName)
                        .input('caption', sql.NVarChar(50), componentData.caption)
                        .input('componentType', sql.TinyInt, componentType)
                        .input('routPath', sql.NVarChar(50), componentData.routPath || '')
                        .input('icon', sql.NVarChar(100), componentData.icon || '')
                        .input('sortOrder', sql.Int, componentData.sortOrder || 0)
                        .input('tableName', sql.NVarChar(50), componentData.tableName || '')
                        .input('submitAPI', sql.NVarChar(100), componentData.submitAPI || '')
                        .input('fetchDataAPI', sql.NVarChar(100), componentData.fetchDataAPI || '')
                        .input('isActive', sql.Bit, convertToBoolean(componentData.isActive))
                        .input('hasAttachment', sql.Bit, convertToBoolean(componentData.hasAttachment))
                        .input('isDynamic', sql.Bit, convertToBoolean(componentData.isDynamic))
                        .query(`
                            UPDATE S00_component 
                            SET subSystemId = @subSystemId,
                                componentName = @componentName,
                                caption = @caption,
                                componentType = @componentType,
                                routPath = @routPath,
                                icon = @icon,
                                sortOrder = @sortOrder,
                                tableName = @tableName,
                                submitAPI = @submitAPI,
                                fetchDataAPI = @fetchDataAPI,
                                isActive = @isActive,
                                hasAttachment = @hasAttachment,
                                isDynamic = @isDynamic,
                                updatedAt = GETDATE()
                            WHERE id = @id
                        `);
                } else {
                    // Insert new component
                    console.log(`🆕 Inserting new component: ${componentData.componentName}`);
                    result = await transaction.request()
                        .input('id', sql.BigInt, newId)
                        .input('subSystemId', sql.BigInt, subSystemId)
                        .input('componentName', sql.NVarChar(50), componentData.componentName)
                        .input('caption', sql.NVarChar(50), componentData.caption)
                        .input('componentType', sql.TinyInt, componentType)
                        .input('routPath', sql.NVarChar(50), componentData.routPath || '')
                        .input('icon', sql.NVarChar(100), componentData.icon || '')
                        .input('sortOrder', sql.Int, componentData.sortOrder || 0)
                        .input('tableName', sql.NVarChar(50), componentData.tableName || '')
                        .input('submitAPI', sql.NVarChar(100), componentData.submitAPI || '')
                        .input('fetchDataAPI', sql.NVarChar(100), componentData.fetchDataAPI || '')
                        .input('isActive', sql.Bit, convertToBoolean(componentData.isActive))
                        .input('hasAttachment', sql.Bit, convertToBoolean(componentData.hasAttachment))
                        .input('isDynamic', sql.Bit, convertToBoolean(componentData.isDynamic))
                        .query(`
                            INSERT INTO S00_component 
                            (id, subSystemId, componentName, caption, componentType, routPath, icon, 
                             sortOrder, tableName, submitAPI, fetchDataAPI, isActive, hasAttachment, isDynamic) 
                            VALUES 
                            (@id, @subSystemId, @componentName, @caption, @componentType, @routPath, @icon,
                             @sortOrder, @tableName, @submitAPI, @fetchDataAPI, @isActive, @hasAttachment, @isDynamic)
                        `);
                }

                results.success++;
                results.insertedIds.push(newId);
                console.log(`✅ Component processed successfully: ${componentData.componentName}`);

            } catch (error) {
                results.failed++;
                results.errors.push({
                    index: index,
                    componentName: componentData.componentName,
                    error: error.message
                });
                console.error(`❌ Error processing component ${componentData.componentName}:`, error.message);
            }
        }

        await transaction.commit();
        console.log(`🎉 Bulk insert completed: ${results.success} successful, ${results.failed} failed`);
        
        return results;

    } catch (error) {
        await transaction.rollback();
        console.error('❌ Bulk insert transaction failed:', error);
        throw error;
    }
}

// ========== S00_system ==========
async function getSystem() {
    try {
        console.log('🔍 Fetching all systems...');
        let pool = await getPool();
        const result = await pool.request().query('SELECT * FROM S00_system WHERE isActive = 1');
        console.log(`✅ Found ${result.recordset.length} systems`);
        return result.recordset;
    } catch (error) {
        console.log('❌ Error in getSystem:', error);
        throw error;
    }
}

async function getSystemById(id) {
    try {
        console.log(`🔍 Fetching system with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('SELECT * FROM S00_system WHERE id = @id AND isActive = 1');
        
        if (result.recordset.length > 0) {
            console.log(`✅ System found: ${result.recordset[0].name}`);
        } else {
            console.log(`⚠️ System not found with ID: ${id}`);
        }
        return result.recordset[0];
    } catch (error) {
        console.log('❌ Error in getSystemById:', error);
        throw error;
    }
}

async function addSystem(systemData) {
    try {
        console.log(`🆕 Adding new system: ${systemData.name}`);
        let pool = await getPool();

        let id;
        if (systemData.id) {
            id = systemData.id;
        } else {
            id = await generateSystemId(pool);
        }
        
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .input('name', sql.NVarChar(100), systemData.name)
            .input('code', sql.NChar(3), systemData.code)
            .input('sortOrder', sql.Int, systemData.sortOrder)
            .input('routPath', sql.NVarChar(50), systemData.routPath)
            .input('icon', sql.NVarChar(100), systemData.icon)
            .input('isActive', sql.Bit, systemData.isActive !== undefined ? systemData.isActive : 1)
            .query(`INSERT INTO S00_system (id, name, code, sortOrder, routPath, icon, isActive) 
                    VALUES (@id, @name, @code, @sortOrder, @routPath, @icon, @isActive)`);
        
        console.log(`✅ System added successfully: ${systemData.name} with ID: ${id}`);
        return { ...result, generatedId: id };
    } catch (error) {
        console.log('❌ Error in addSystem:', error);
        throw error;
    }
}

async function updateSystem(systemData) {
    try {
        console.log(`✏️ Updating system with ID: ${systemData.id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, systemData.id)
            .input('name', sql.NVarChar(100), systemData.name)
            .input('code', sql.NChar(3), systemData.code)
            .input('sortOrder', sql.Int, systemData.sortOrder)
            .input('routPath', sql.NVarChar(50), systemData.routPath)
            .input('icon', sql.NVarChar(100), systemData.icon)
            .input('isActive', sql.Bit, systemData.isActive)
            .query(`UPDATE S00_system SET name = @name, code = @code, sortOrder = @sortOrder, 
                    routPath = @routPath, icon = @icon, isActive = @isActive WHERE id = @id`);
        
        console.log(`✅ System updated successfully: ${systemData.name}`);
        return result;
    } catch (error) {
        console.log('❌ Error in updateSystem:', error);
        throw error;
    }
}

async function deleteSystem(id) {
    try {
        console.log(`🗑️ Deleting system with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('UPDATE S00_system SET isActive = 0 WHERE id = @id');
        
        console.log(`✅ System deleted successfully: ${id}`);
        return result;
    } catch (error) {
        console.log('❌ Error in deleteSystem:', error);
        throw error;
    }
}

// ========== S00_subSystem ==========
async function getSubSystem() {
    try {
        console.log('🔍 Fetching all subsystems...');
        let pool = await getPool();
        const result = await pool.request().query('SELECT * FROM S00_subSystem WHERE isActive = 1');
        console.log(`✅ Found ${result.recordset.length} subsystems`);
        return result.recordset;
    } catch (error) {
        console.log('❌ Error in getSubSystem:', error);
        throw error;
    }
}

async function getSubSystemById(id) {
    try {
        console.log(`🔍 Fetching subsystem with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('SELECT * FROM S00_subSystem WHERE id = @id AND isActive = 1');
        
        if (result.recordset.length > 0) {
            console.log(`✅ SubSystem found: ${result.recordset[0].name}`);
        } else {
            console.log(`⚠️ SubSystem not found with ID: ${id}`);
        }
        return result.recordset[0];
    } catch (error) {
        console.log('❌ Error in getSubSystemById:', error);
        throw error;
    }
}

async function addSubSystem(subSystemData) {
    try {
        console.log(`🆕 Adding new subsystem: ${subSystemData.name}`);
        let pool = await getPool();

        let id;
        if (subSystemData.id) {
            id = subSystemData.id;
        } else {
            id = await generateSubSystemId(pool);
        }
        
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .input('systemId', sql.BigInt, subSystemData.systemId)
            .input('name', sql.NVarChar(100), subSystemData.name)
            .input('sortOrder', sql.Int, subSystemData.sortOrder)
            .input('routPath', sql.NVarChar(50), subSystemData.routPath)
            .input('icon', sql.NVarChar(100), subSystemData.icon)
            .input('hasExclusiveReport', sql.Bit, subSystemData.hasExclusiveReport !== undefined ? subSystemData.hasExclusiveReport : 0)
            .input('isActive', sql.Bit, subSystemData.isActive !== undefined ? subSystemData.isActive : 1)
            .query(`INSERT INTO S00_subSystem (id, systemId, name, sortOrder, routPath, icon, hasExclusiveReport, isActive) 
                    VALUES (@id, @systemId, @name, @sortOrder, @routPath, @icon, @hasExclusiveReport, @isActive)`);
        
        console.log(`✅ SubSystem added successfully: ${subSystemData.name} with ID: ${id}`);
        return { ...result, generatedId: id };
    } catch (error) {
        console.log('❌ Error in addSubSystem:', error);
        throw error;
    }
}

async function updateSubSystem(subSystemData) {
    try {
        console.log(`✏️ Updating subsystem with ID: ${subSystemData.id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, subSystemData.id)
            .input('systemId', sql.BigInt, subSystemData.systemId)
            .input('name', sql.NVarChar(100), subSystemData.name)
            .input('sortOrder', sql.Int, subSystemData.sortOrder)
            .input('routPath', sql.NVarChar(50), subSystemData.routPath)
            .input('icon', sql.NVarChar(100), subSystemData.icon)
            .input('hasExclusiveReport', sql.Bit, subSystemData.hasExclusiveReport)
            .input('isActive', sql.Bit, subSystemData.isActive)
            .query(`UPDATE S00_subSystem SET systemId = @systemId, name = @name, sortOrder = @sortOrder, 
                    routPath = @routPath, icon = @icon, hasExclusiveReport = @hasExclusiveReport, 
                    isActive = @isActive WHERE id = @id`);
        
        console.log(`✅ SubSystem updated successfully: ${subSystemData.name}`);
        return result;
    } catch (error) {
        console.log('❌ Error in updateSubSystem:', error);
        throw error;
    }
}

async function deleteSubSystem(id) {
    try {
        console.log(`🗑️ Deleting subsystem with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('UPDATE S00_subSystem SET isActive = 0 WHERE id = @id');
        
        console.log(`✅ SubSystem deleted successfully: ${id}`);
        return result;
    } catch (error) {
        console.log('❌ Error in deleteSubSystem:', error);
        throw error;
    }
}

// ========== S00_component ==========
async function getComponent() {
    try {
        console.log('🔍 Fetching all components...');
        let pool = await getPool();
        
        const result = await pool.request().query(`
            SELECT 
                c.*,
                s.name as subSystemName,
                s.systemId,
                sys.name as systemName,
                parent.componentName as parentName
            FROM S00_component c
            LEFT JOIN S00_subSystem s ON c.subSystemId = s.id AND s.isActive = 1
            LEFT JOIN S00_system sys ON s.systemId = sys.id AND sys.isActive = 1
            LEFT JOIN S00_component parent ON c.parentId = parent.id AND parent.isActive = 1
            WHERE c.isActive = 1
        `);
        
        console.log(`✅ Found ${result.recordset.length} components`);
        
        if (result.recordset.length > 0) {
            console.log('📋 Sample component with joins:', result.recordset[0]);
        }
        
        return result.recordset;
    } catch (error) {
        console.log('❌ Error in getComponent:', error);
        throw error;
    }
}

async function getComponentById(id) {
    try {
        console.log(`🔍 Fetching component with ID: ${id}`);
        let pool = await getPool();
        
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query(`
                SELECT 
                    c.*,
                    s.name as subSystemName,
                    s.systemId,
                    sys.name as systemName
                FROM S00_component c
                LEFT JOIN S00_subSystem s ON c.subSystemId = s.id AND s.isActive = 1
                LEFT JOIN S00_system sys ON s.systemId = sys.id AND sys.isActive = 1
                WHERE c.id = @id AND c.isActive = 1
            `);
        
        if (result.recordset.length > 0) {
            console.log(`✅ Component found with joins:`, result.recordset[0]);
        } else {
            console.log(`⚠️ Component not found with ID: ${id}`);
        }
        return result.recordset[0];
    } catch (error) {
        console.log('❌ Error in getComponentById:', error);
        throw error;
    }
}

async function addComponent(componentData) {
    try {
        console.log(`🆕 Adding new component: ${componentData.componentName}`);
        let pool = await getPool();

        let id;
        if (componentData.id) {
            id = componentData.id;
        } else {
            id = await generateComponentId(pool);
        }
        
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .input('subSystemId', sql.BigInt, componentData.subSystemId)
            .input('parentId', sql.BigInt, componentData.parentId)
            .input('rootComponentId', sql.BigInt, componentData.rootComponentId)
            .input('componentType', sql.TinyInt, componentData.componentType)
            .input('isPartOfParent', sql.Bit, componentData.isPartOfParent !== undefined ? componentData.isPartOfParent : 0)
            .input('updateInsteadOfInsert', sql.Bit, componentData.updateInsteadOfInsert !== undefined ? componentData.updateInsteadOfInsert : 0)
            .input('componentName', sql.NVarChar(50), componentData.componentName)
            .input('caption', sql.NVarChar(50), componentData.caption)
            .input('sortOrder', sql.Int, componentData.sortOrder)
            .input('routPath', sql.NVarChar(50), componentData.routPath)
            .input('icon', sql.NVarChar(100), componentData.icon)
            .input('submitAPI', sql.NVarChar(100), componentData.submitAPI)
            .input('fetchDataAPI', sql.NVarChar(100), componentData.fetchDataAPI)
            .input('hasAttachment', sql.Bit, componentData.hasAttachment !== undefined ? componentData.hasAttachment : 0)
            .input('isActive', sql.Bit, componentData.isActive !== undefined ? componentData.isActive : 1)
            .input('tableName', sql.NVarChar(50), componentData.tableName)
            .input('extendedAttributes', sql.NVarChar(sql.MAX), componentData.extendedAttributes)
            .input('hasExclusiveReport', sql.Bit, componentData.hasExclusiveReport !== undefined ? componentData.hasExclusiveReport : 0)
            .input('targetPageType', sql.NVarChar(50), componentData.targetPageType)
            .input('isDynamic', sql.Bit, componentData.isDynamic !== undefined ? componentData.isDynamic : 1)
            .query(`INSERT INTO S00_component (id, subSystemId, parentId, rootComponentId, componentType, isPartOfParent, 
                    updateInsteadOfInsert, componentName, caption, sortOrder, routPath, icon, submitAPI, fetchDataAPI, 
                    hasAttachment, isActive, tableName, extendedAttributes, hasExclusiveReport, targetPageType, isDynamic) 
                    VALUES (@id, @subSystemId, @parentId, @rootComponentId, @componentType, @isPartOfParent, 
                    @updateInsteadOfInsert, @componentName, @caption, @sortOrder, @routPath, @icon, @submitAPI, @fetchDataAPI, 
                    @hasAttachment, @isActive, @tableName, @extendedAttributes, @hasExclusiveReport, @targetPageType, @isDynamic)`);
        
        console.log(`✅ Component added successfully: ${componentData.componentName} with ID: ${id}`);
        return { ...result, generatedId: id };
    } catch (error) {
        console.log('❌ Error in addComponent:', error);
        throw error;
    }
}

async function updateComponent(componentData) {
    try {
        console.log(`✏️ Updating component with ID: ${componentData.id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, componentData.id)
            .input('subSystemId', sql.BigInt, componentData.subSystemId)
            .input('parentId', sql.BigInt, componentData.parentId)
            .input('rootComponentId', sql.BigInt, componentData.rootComponentId)
            .input('componentType', sql.TinyInt, componentData.componentType)
            .input('isPartOfParent', sql.Bit, componentData.isPartOfParent)
            .input('updateInsteadOfInsert', sql.Bit, componentData.updateInsteadOfInsert)
            .input('componentName', sql.NVarChar(50), componentData.componentName)
            .input('caption', sql.NVarChar(50), componentData.caption)
            .input('sortOrder', sql.Int, componentData.sortOrder)
            .input('routPath', sql.NVarChar(50), componentData.routPath)
            .input('icon', sql.NVarChar(100), componentData.icon)
            .input('submitAPI', sql.NVarChar(100), componentData.submitAPI)
            .input('fetchDataAPI', sql.NVarChar(100), componentData.fetchDataAPI)
            .input('hasAttachment', sql.Bit, componentData.hasAttachment)
            .input('isActive', sql.Bit, componentData.isActive)
            .input('tableName', sql.NVarChar(50), componentData.tableName)
            .input('extendedAttributes', sql.NVarChar(sql.MAX), componentData.extendedAttributes)
            .input('hasExclusiveReport', sql.Bit, componentData.hasExclusiveReport)
            .input('targetPageType', sql.NVarChar(50), componentData.targetPageType)
            .input('isDynamic', sql.Bit, componentData.isDynamic)
            .query(`UPDATE S00_component SET subSystemId = @subSystemId, parentId = @parentId, rootComponentId = @rootComponentId, 
                    componentType = @componentType, isPartOfParent = @isPartOfParent, updateInsteadOfInsert = @updateInsteadOfInsert, 
                    componentName = @componentName, caption = @caption, sortOrder = @sortOrder, routPath = @routPath, icon = @icon, 
                    submitAPI = @submitAPI, fetchDataAPI = @fetchDataAPI, hasAttachment = @hasAttachment, isActive = @isActive, 
                    tableName = @tableName, extendedAttributes = @extendedAttributes, hasExclusiveReport = @hasExclusiveReport, 
                    targetPageType = @targetPageType, isDynamic = @isDynamic WHERE id = @id`);
        
        console.log(`✅ Component updated successfully: ${componentData.componentName}`);
        return result;
    } catch (error) {
        console.log('❌ Error in updateComponent:', error);
        throw error;
    }
}

async function deleteComponent(id) {
    try {
        console.log(`🗑️ Deleting component with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('UPDATE S00_component SET isActive = 0 WHERE id = @id');
        
        console.log(`✅ Component deleted successfully: ${id}`);
        return result;
    } catch (error) {
        console.log('❌ Error in deleteComponent:', error);
        throw error;
    }
}

// ========== Lookup Tables برای Component Types ==========
async function getComponentTypes() {
    try {
        console.log('🔍 Fetching component types...');
        let pool = await getPool();
        const result = await pool.request().query(`
            SELECT 
                1 as id, N'فرم' as name, 1 as sortOrder
            UNION ALL
            SELECT 2, N'گزارش', 2
            UNION ALL  
            SELECT 3, N'داشبورد', 3
            UNION ALL
            SELECT 4, N'تنظیمات', 4
        `);
        console.log(`✅ Found ${result.recordset.length} component types`);
        return result.recordset;
    } catch (error) {
        console.log('❌ Error in getComponentTypes:', error);
        throw error;
    }
}

async function getComponentNameTypes() {
    try {
        console.log('🔍 Fetching component name types...');
        let pool = await getPool();
        const result = await pool.request().query(`
            SELECT 
                1 as id, N'Grid' as name, 1 as sortOrder
            UNION ALL
            SELECT 2, N'Header', 2
            UNION ALL  
            SELECT 3, N'Menu', 3
            UNION ALL
            SELECT 4, N'Tab', 4
            UNION ALL
            SELECT 5, N'TabGrid', 5
        `);
        console.log(`✅ Found ${result.recordset.length} component name types`);
        return result.recordset;
    } catch (error) {
        console.log('❌ Error in getComponentNameTypes:', error);
        throw error;
    }
}

async function getParentComponents() {
    try {
        console.log('🔍 Fetching parent components...');
        let pool = await getPool();
        const result = await pool.request().query(`
            SELECT 
                id,
                componentName as name,
                caption
            FROM S00_component 
            WHERE isActive = 1 AND parentId IS NULL
            ORDER BY componentName
        `);
        console.log(`✅ Found ${result.recordset.length} parent components`);
        return result.recordset;
    } catch (error) {
        console.log('❌ Error in getParentComponents:', error);
        throw error;
    }
}

// سایر توابع (field, component_field, baseDefinition, fixedValue, SPName) مانند قبل باقی می‌مانند
// [بقیه توابع بدون تغییر مانند کد قبلی]

// ========== S00_field ==========
async function getField() {
    try {
        console.log('🔍 Fetching all fields...');
        let pool = await getPool();
        const result = await pool.request().query('SELECT * FROM S00_field WHERE isActive = 1');
        console.log(`✅ Found ${result.recordset.length} fields`);
        return result.recordset;
    } catch (error) {
        console.log('❌ Error in getField:', error);
        throw error;
    }
}

async function getFieldById(id) {
    try {
        console.log(`🔍 Fetching field with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('SELECT * FROM S00_field WHERE id = @id AND isActive = 1');
        
        if (result.recordset.length > 0) {
            console.log(`✅ Field found: ${result.recordset[0].fieldName}`);
        } else {
            console.log(`⚠️ Field not found with ID: ${id}`);
        }
        return result.recordset[0];
    } catch (error) {
        console.log('❌ Error in getFieldById:', error);
        throw error;
    }
}

async function addField(fieldData) {
    try {
        console.log(`🆕 Adding new field: ${fieldData.fieldName}`);
        let pool = await getPool();

        let id;
        if (fieldData.id) {
            id = fieldData.id;
        } else {
            id = await generateFieldId(pool);
        }
        
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .input('tableName', sql.NVarChar(50), fieldData.tableName)
            .input('fieldName', sql.NVarChar(50), fieldData.fieldName)
            .input('isPK', sql.Bit, fieldData.isPK !== undefined ? fieldData.isPK : 0)
            .input('aliasName', sql.NVarChar(101), fieldData.aliasName)
            .input('dataType', sql.NVarChar(50), fieldData.dataType)
            .input('maxLen', sql.Int, fieldData.maxLen)
            .input('minLen', sql.Int, fieldData.minLen)
            .input('isNullable', sql.Bit, fieldData.isNullable !== undefined ? fieldData.isNullable : 1)
            .input('description', sql.NVarChar(200), fieldData.description)
            .input('sortOrder', sql.Int, fieldData.sortOrder)
            .input('defaultValue', sql.NVarChar(50), fieldData.defaultValue)
            .input('isActive', sql.Bit, fieldData.isActive !== undefined ? fieldData.isActive : 1)
            .query(`INSERT INTO S00_field (id, tableName, fieldName, isPK, aliasName, dataType, maxLen, minLen, 
                    isNullable, description, sortOrder, defaultValue, isActive) 
                    VALUES (@id, @tableName, @fieldName, @isPK, @aliasName, @dataType, @maxLen, @minLen, 
                    @isNullable, @description, @sortOrder, @defaultValue, @isActive)`);
        
        console.log(`✅ Field added successfully: ${fieldData.fieldName} with ID: ${id}`);
        return { ...result, generatedId: id };
    } catch (error) {
        console.log('❌ Error in addField:', error);
        throw error;
    }
}

async function updateField(fieldData) {
    try {
        console.log(`✏️ Updating field with ID: ${fieldData.id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, fieldData.id)
            .input('tableName', sql.NVarChar(50), fieldData.tableName)
            .input('fieldName', sql.NVarChar(50), fieldData.fieldName)
            .input('isPK', sql.Bit, fieldData.isPK)
            .input('aliasName', sql.NVarChar(101), fieldData.aliasName)
            .input('dataType', sql.NVarChar(50), fieldData.dataType)
            .input('maxLen', sql.Int, fieldData.maxLen)
            .input('minLen', sql.Int, fieldData.minLen)
            .input('isNullable', sql.Bit, fieldData.isNullable)
            .input('description', sql.NVarChar(200), fieldData.description)
            .input('sortOrder', sql.Int, fieldData.sortOrder)
            .input('defaultValue', sql.NVarChar(50), fieldData.defaultValue)
            .input('isActive', sql.Bit, fieldData.isActive)
            .query(`UPDATE S00_field SET tableName = @tableName, fieldName = @fieldName, isPK = @isPK, 
                    aliasName = @aliasName, dataType = @dataType, maxLen = @maxLen, minLen = @minLen, 
                    isNullable = @isNullable, description = @description, sortOrder = @sortOrder, 
                    defaultValue = @defaultValue, isActive = @isActive WHERE id = @id`);
        
        console.log(`✅ Field updated successfully: ${fieldData.fieldName}`);
        return result;
    } catch (error) {
        console.log('❌ Error in updateField:', error);
        throw error;
    }
}

async function deleteField(id) {
    try {
        console.log(`🗑️ Deleting field with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('UPDATE S00_field SET isActive = 0 WHERE id = @id');
        
        console.log(`✅ Field deleted successfully: ${id}`);
        return result;
    } catch (error) {
        console.log('❌ Error in deleteField:', error);
        throw error;
    }
}

// ========== S00_component_field ==========
async function getComponentField() {
    try {
        console.log('🔍 Fetching all component fields...');
        let pool = await getPool();
        const result = await pool.request().query('SELECT * FROM S00_component_field WHERE isActive = 1');
        console.log(`✅ Found ${result.recordset.length} component fields`);
        return result.recordset;
    } catch (error) {
        console.log('❌ Error in getComponentField:', error);
        throw error;
    }
}

async function getComponentFieldById(id) {
    try {
        console.log(`🔍 Fetching component field with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('SELECT * FROM S00_component_field WHERE id = @id AND isActive = 1');
        
        if (result.recordset.length > 0) {
            console.log(`✅ Component field found with ID: ${id}`);
        } else {
            console.log(`⚠️ Component field not found with ID: ${id}`);
        }
        return result.recordset[0];
    } catch (error) {
        console.log('❌ Error in getComponentFieldById:', error);
        throw error;
    }
}

async function addComponentField(componentFieldData) {
    try {
        console.log(`🆕 Adding new component field`);
        let pool = await getPool();

        let id;
        if (componentFieldData.id) {
            id = componentFieldData.id;
        } else {
            id = await generateComponentFieldId(pool);
        }
        
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .input('subSystemId', sql.BigInt, componentFieldData.subSystemId)
            .input('componentId', sql.BigInt, componentFieldData.componentId)
            .input('fieldId', sql.BigInt, componentFieldData.fieldId)
            .input('aliasName', sql.NVarChar(101), componentFieldData.aliasName)
            .input('baseTypeCode', sql.Int, componentFieldData.baseTypeCode)
            .input('sortOrder', sql.Int, componentFieldData.sortOrder)
            .input('caption', sql.NVarChar(100), componentFieldData.caption)
            .input('description', sql.NVarChar(200), componentFieldData.description)
            .input('isReadOnly', sql.Bit, componentFieldData.isReadOnly !== undefined ? componentFieldData.isReadOnly : 0)
            .input('isEnabled', sql.Bit, componentFieldData.isEnabled !== undefined ? componentFieldData.isEnabled : 1)
            .input('neverVisible', sql.Bit, componentFieldData.neverVisible !== undefined ? componentFieldData.neverVisible : 0)
            .input('isVisible', sql.Bit, componentFieldData.isVisible !== undefined ? componentFieldData.isVisible : 1)
            .input('isVisibleInGrid', sql.Bit, componentFieldData.isVisibleInGrid !== undefined ? componentFieldData.isVisibleInGrid : 1)
            .input('isMandatory', sql.Bit, componentFieldData.isMandatory !== undefined ? componentFieldData.isMandatory : 1)
            .input('isUnique', sql.Bit, componentFieldData.isUnique !== undefined ? componentFieldData.isUnique : 1)
            .input('uniquenessCheckAPI', sql.NVarChar(sql.MAX), componentFieldData.uniquenessCheckAPI)
            .input('needToValidate', sql.Bit, componentFieldData.needToValidate !== undefined ? componentFieldData.needToValidate : 1)
            .input('validationRule', sql.NVarChar(50), componentFieldData.validationRule)
            .input('useInSaveMethod', sql.Bit, componentFieldData.useInSaveMethod !== undefined ? componentFieldData.useInSaveMethod : 1)
            .input('useInOrderBy', sql.Bit, componentFieldData.useInOrderBy !== undefined ? componentFieldData.useInOrderBy : 0)
            .input('fetchDataAPI', sql.NVarChar(sql.MAX), componentFieldData.fetchDataAPI)
            .input('masterFieldId', sql.BigInt, componentFieldData.masterFieldId)
            .input('uiComponentType', sql.NVarChar(50), componentFieldData.uiComponentType)
            .input('isActive', sql.Bit, componentFieldData.isActive !== undefined ? componentFieldData.isActive : 1)
            .input('attachedField', sql.NVarChar(150), componentFieldData.attachedField)
            .input('fetchDataCondition', sql.NVarChar(sql.MAX), componentFieldData.fetchDataCondition)
            .input('fieldType', sql.TinyInt, componentFieldData.fieldType)
            .input('isFullLength', sql.Bit, componentFieldData.isFullLength !== undefined ? componentFieldData.isFullLength : 0)
            .input('fieldSum', sql.Int, componentFieldData.fieldSum)
            .query(`INSERT INTO S00_component_field (id, subSystemId, componentId, fieldId, aliasName, baseTypeCode, sortOrder, 
                    caption, description, isReadOnly, isEnabled, neverVisible, isVisible, isVisibleInGrid, isMandatory, 
                    isUnique, uniquenessCheckAPI, needToValidate, validationRule, useInSaveMethod, useInOrderBy, 
                    fetchDataAPI, masterFieldId, uiComponentType, isActive, attachedField, fetchDataCondition, 
                    fieldType, isFullLength, fieldSum) 
                    VALUES (@id, @subSystemId, @componentId, @fieldId, @aliasName, @baseTypeCode, @sortOrder, 
                    @caption, @description, @isReadOnly, @isEnabled, @neverVisible, @isVisible, @isVisibleInGrid, 
                    @isMandatory, @isUnique, @uniquenessCheckAPI, @needToValidate, @validationRule, @useInSaveMethod, 
                    @useInOrderBy, @fetchDataAPI, @masterFieldId, @uiComponentType, @isActive, @attachedField, 
                    @fetchDataCondition, @fieldType, @isFullLength, @fieldSum)`);
        
        console.log(`✅ Component field added successfully with ID: ${id}`);
        return { ...result, generatedId: id };
    } catch (error) {
        console.log('❌ Error in addComponentField:', error);
        throw error;
    }
}

async function updateComponentField(componentFieldData) {
    try {
        console.log(`✏️ Updating component field with ID: ${componentFieldData.id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, componentFieldData.id)
            .input('subSystemId', sql.BigInt, componentFieldData.subSystemId)
            .input('componentId', sql.BigInt, componentFieldData.componentId)
            .input('fieldId', sql.BigInt, componentFieldData.fieldId)
            .input('aliasName', sql.NVarChar(101), componentFieldData.aliasName)
            .input('baseTypeCode', sql.Int, componentFieldData.baseTypeCode)
            .input('sortOrder', sql.Int, componentFieldData.sortOrder)
            .input('caption', sql.NVarChar(100), componentFieldData.caption)
            .input('description', sql.NVarChar(200), componentFieldData.description)
            .input('isReadOnly', sql.Bit, componentFieldData.isReadOnly)
            .input('isEnabled', sql.Bit, componentFieldData.isEnabled)
            .input('neverVisible', sql.Bit, componentFieldData.neverVisible)
            .input('isVisible', sql.Bit, componentFieldData.isVisible)
            .input('isVisibleInGrid', sql.Bit, componentFieldData.isVisibleInGrid)
            .input('isMandatory', sql.Bit, componentFieldData.isMandatory)
            .input('isUnique', sql.Bit, componentFieldData.isUnique)
            .input('uniquenessCheckAPI', sql.NVarChar(sql.MAX), componentFieldData.uniquenessCheckAPI)
            .input('needToValidate', sql.Bit, componentFieldData.needToValidate)
            .input('validationRule', sql.NVarChar(50), componentFieldData.validationRule)
            .input('useInSaveMethod', sql.Bit, componentFieldData.useInSaveMethod)
            .input('useInOrderBy', sql.Bit, componentFieldData.useInOrderBy)
            .input('fetchDataAPI', sql.NVarChar(sql.MAX), componentFieldData.fetchDataAPI)
            .input('masterFieldId', sql.BigInt, componentFieldData.masterFieldId)
            .input('uiComponentType', sql.NVarChar(50), componentFieldData.uiComponentType)
            .input('isActive', sql.Bit, componentFieldData.isActive)
            .input('attachedField', sql.NVarChar(150), componentFieldData.attachedField)
            .input('fetchDataCondition', sql.NVarChar(sql.MAX), componentFieldData.fetchDataCondition)
            .input('fieldType', sql.TinyInt, componentFieldData.fieldType)
            .input('isFullLength', sql.Bit, componentFieldData.isFullLength)
            .input('fieldSum', sql.Int, componentFieldData.fieldSum)
            .query(`UPDATE S00_component_field SET subSystemId = @subSystemId, componentId = @componentId, 
                    fieldId = @fieldId, aliasName = @aliasName, baseTypeCode = @baseTypeCode, sortOrder = @sortOrder, 
                    caption = @caption, description = @description, isReadOnly = @isReadOnly, isEnabled = @isEnabled, 
                    neverVisible = @neverVisible, isVisible = @isVisible, isVisibleInGrid = @isVisibleInGrid, 
                    isMandatory = @isMandatory, isUnique = @isUnique, uniquenessCheckAPI = @uniquenessCheckAPI, 
                    needToValidate = @needToValidate, validationRule = @validationRule, useInSaveMethod = @useInSaveMethod, 
                    useInOrderBy = @useInOrderBy, fetchDataAPI = @fetchDataAPI, masterFieldId = @masterFieldId, 
                    uiComponentType = @uiComponentType, isActive = @isActive, attachedField = @attachedField, 
                    fetchDataCondition = @fetchDataCondition, fieldType = @fieldType, isFullLength = @isFullLength, 
                    fieldSum = @fieldSum WHERE id = @id`);
        
        console.log(`✅ Component field updated successfully: ${componentFieldData.id}`);
        return result;
    } catch (error) {
        console.log('❌ Error in updateComponentField:', error);
        throw error;
    }
}

async function deleteComponentField(id) {
    try {
        console.log(`🗑️ Deleting component field with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('UPDATE S00_component_field SET isActive = 0 WHERE id = @id');
        
        console.log(`✅ Component field deleted successfully: ${id}`);
        return result;
    } catch (error) {
        console.log('❌ Error in deleteComponentField:', error);
        throw error;
    }
}

// ========== S00_baseDefinition ==========
async function getBaseDefinition() {
    try {
        console.log('🔍 Fetching all base definitions...');
        let pool = await getPool();
        const result = await pool.request().query('SELECT * FROM S00_baseDefinition WHERE isDeleted = 0');
        console.log(`✅ Found ${result.recordset.length} base definitions`);
        return result.recordset;
    } catch (error) {
        console.log('❌ Error in getBaseDefinition:', error);
        throw error;
    }
}

async function getBaseDefinitionById(id) {
    try {
        console.log(`🔍 Fetching base definition with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('SELECT * FROM S00_baseDefinition WHERE id = @id AND isDeleted = 0');
        
        if (result.recordset.length > 0) {
            console.log(`✅ Base definition found: ${result.recordset[0].name}`);
        } else {
            console.log(`⚠️ Base definition not found with ID: ${id}`);
        }
        return result.recordset[0];
    } catch (error) {
        console.log('❌ Error in getBaseDefinitionById:', error);
        throw error;
    }
}

async function addBaseDefinition(baseDefinitionData) {
    try {
        console.log(`🆕 Adding new base definition: ${baseDefinitionData.name}`);
        let pool = await getPool();

        let id;
        if (baseDefinitionData.id) {
            id = baseDefinitionData.id;
        } else {
            id = await generateBaseDefinitionId(pool);
        }
        
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .input('baseDefinitionType', sql.Int, baseDefinitionData.baseDefinitionType)
            .input('name', sql.NVarChar(200), baseDefinitionData.name)
            .input('sortOrder', sql.Int, baseDefinitionData.sortOrder)
            .input('isDeleted', sql.Bit, baseDefinitionData.isDeleted !== undefined ? baseDefinitionData.isDeleted : 0)
            .query(`INSERT INTO S00_baseDefinition (id, baseDefinitionType, name, sortOrder, isDeleted) 
                    VALUES (@id, @baseDefinitionType, @name, @sortOrder, @isDeleted)`);
        
        console.log(`✅ Base definition added successfully: ${baseDefinitionData.name} with ID: ${id}`);
        return { ...result, generatedId: id };
    } catch (error) {
        console.log('❌ Error in addBaseDefinition:', error);
        throw error;
    }
}

async function updateBaseDefinition(baseDefinitionData) {
    try {
        console.log(`✏️ Updating base definition with ID: ${baseDefinitionData.id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, baseDefinitionData.id)
            .input('baseDefinitionType', sql.Int, baseDefinitionData.baseDefinitionType)
            .input('name', sql.NVarChar(200), baseDefinitionData.name)
            .input('sortOrder', sql.Int, baseDefinitionData.sortOrder)
            .input('isDeleted', sql.Bit, baseDefinitionData.isDeleted)
            .query(`UPDATE S00_baseDefinition SET baseDefinitionType = @baseDefinitionType, name = @name, 
                    sortOrder = @sortOrder, isDeleted = @isDeleted WHERE id = @id`);
        
        console.log(`✅ Base definition updated successfully: ${baseDefinitionData.name}`);
        return result;
    } catch (error) {
        console.log('❌ Error in updateBaseDefinition:', error);
        throw error;
    }
}

async function deleteBaseDefinition(id) {
    try {
        console.log(`🗑️ Deleting base definition with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('UPDATE S00_baseDefinition SET isDeleted = 1 WHERE id = @id');
        
        console.log(`✅ Base definition deleted successfully: ${id}`);
        return result;
    } catch (error) {
        console.log('❌ Error in deleteBaseDefinition:', error);
        throw error;
    }
}

// ========== S00_fixedValue ==========
async function getFixedValue() {
    try {
        console.log('🔍 Fetching all fixed values...');
        let pool = await getPool();
        const result = await pool.request().query('SELECT * FROM S00_fixedValue WHERE isDeleted = 0');
        console.log(`✅ Found ${result.recordset.length} fixed values`);
        return result.recordset;
    } catch (error) {
        console.log('❌ Error in getFixedValue:', error);
        throw error;
    }
}

async function getFixedValueById(id) {
    try {
        console.log(`🔍 Fetching fixed value with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('SELECT * FROM S00_fixedValue WHERE id = @id AND isDeleted = 0');
        
        if (result.recordset.length > 0) {
            console.log(`✅ Fixed value found: ${result.recordset[0].name}`);
        } else {
            console.log(`⚠️ Fixed value not found with ID: ${id}`);
        }
        return result.recordset[0];
    } catch (error) {
        console.log('❌ Error in getFixedValueById:', error);
        throw error;
    }
}

async function addFixedValue(fixedValueData) {
    try {
        console.log(`🆕 Adding new fixed value: ${fixedValueData.name}`);
        let pool = await getPool();

        let id;
        if (fixedValueData.id) {
            id = fixedValueData.id;
        } else {
            id = await generateFixedValueId(pool);
        }
        
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .input('fixedValueType', sql.Int, fixedValueData.fixedValueType)
            .input('name', sql.NVarChar(200), fixedValueData.name)
            .input('sortOrder', sql.Int, fixedValueData.sortOrder)
            .input('isDeleted', sql.Bit, fixedValueData.isDeleted !== undefined ? fixedValueData.isDeleted : 0)
            .query(`INSERT INTO S00_fixedValue (id, fixedValueType, name, sortOrder, isDeleted) 
                    VALUES (@id, @fixedValueType, @name, @sortOrder, @isDeleted)`);
        
        console.log(`✅ Fixed value added successfully: ${fixedValueData.name} with ID: ${id}`);
        return { ...result, generatedId: id };
    } catch (error) {
        console.log('❌ Error in addFixedValue:', error);
        throw error;
    }
}

async function updateFixedValue(fixedValueData) {
    try {
        console.log(`✏️ Updating fixed value with ID: ${fixedValueData.id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, fixedValueData.id)
            .input('fixedValueType', sql.Int, fixedValueData.fixedValueType)
            .input('name', sql.NVarChar(200), fixedValueData.name)
            .input('sortOrder', sql.Int, fixedValueData.sortOrder)
            .input('isDeleted', sql.Bit, fixedValueData.isDeleted)
            .query(`UPDATE S00_fixedValue SET fixedValueType = @fixedValueType, name = @name, 
                    sortOrder = @sortOrder, isDeleted = @isDeleted WHERE id = @id`);
        
        console.log(`✅ Fixed value updated successfully: ${fixedValueData.name}`);
        return result;
    } catch (error) {
        console.log('❌ Error in updateFixedValue:', error);
        throw error;
    }
}

async function deleteFixedValue(id) {
    try {
        console.log(`🗑️ Deleting fixed value with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('UPDATE S00_fixedValue SET isDeleted = 1 WHERE id = @id');
        
        console.log(`✅ Fixed value deleted successfully: ${id}`);
        return result;
    } catch (error) {
        console.log('❌ Error in deleteFixedValue:', error);
        throw error;
    }
}

// ========== S00_SPName ==========
async function getSPName() {
    try {
        console.log('🔍 Fetching all SP names...');
        let pool = await getPool();
        const result = await pool.request().query('SELECT * FROM S00_SPName');
        console.log(`✅ Found ${result.recordset.length} SP names`);
        return result.recordset;
    } catch (error) {
        console.log('❌ Error in getSPName:', error);
        throw error;
    }
}

async function getSPNameById(id) {
    try {
        console.log(`🔍 Fetching SP name with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('SELECT * FROM S00_SPName WHERE id = @id');
        
        if (result.recordset.length > 0) {
            console.log(`✅ SP name found: ${result.recordset[0].spName}`);
        } else {
            console.log(`⚠️ SP name not found with ID: ${id}`);
        }
        return result.recordset[0];
    } catch (error) {
        console.log('❌ Error in getSPNameById:', error);
        throw error;
    }
}

async function addSPName(spNameData) {
    try {
        console.log(`🆕 Adding new SP name: ${spNameData.spName}`);
        let pool = await getPool();

        let id;
        if (spNameData.id) {
            id = spNameData.id;
        } else {
            id = await generateSPNameId(pool);
        }
        
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .input('subSystemId', sql.BigInt, spNameData.subSystemId)
            .input('componentId', sql.BigInt, spNameData.componentId)
            .input('tableName', sql.NVarChar(50), spNameData.tableName)
            .input('spType', sql.TinyInt, spNameData.spType)
            .input('condition', sql.NVarChar(50), spNameData.condition)
            .input('spName', sql.NVarChar(200), spNameData.spName)
            .input('manuallyChanged', sql.Bit, spNameData.manuallyChanged !== undefined ? spNameData.manuallyChanged : 0)
            .query(`INSERT INTO S00_SPName (id, subSystemId, componentId, tableName, spType, condition, spName, manuallyChanged) 
                    VALUES (@id, @subSystemId, @componentId, @tableName, @spType, @condition, @spName, @manuallyChanged)`);
        
        console.log(`✅ SP name added successfully: ${spNameData.spName} with ID: ${id}`);
        return { ...result, generatedId: id };
    } catch (error) {
        console.log('❌ Error in addSPName:', error);
        throw error;
    }
}

async function updateSPName(spNameData) {
    try {
        console.log(`✏️ Updating SP name with ID: ${spNameData.id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, spNameData.id)
            .input('subSystemId', sql.BigInt, spNameData.subSystemId)
            .input('componentId', sql.BigInt, spNameData.componentId)
            .input('tableName', sql.NVarChar(50), spNameData.tableName)
            .input('spType', sql.TinyInt, spNameData.spType)
            .input('condition', sql.NVarChar(50), spNameData.condition)
            .input('spName', sql.NVarChar(200), spNameData.spName)
            .input('manuallyChanged', sql.Bit, spNameData.manuallyChanged)
            .query(`UPDATE S00_SPName SET subSystemId = @subSystemId, componentId = @componentId, 
                    tableName = @tableName, spType = @spType, condition = @condition, spName = @spName, 
                    manuallyChanged = @manuallyChanged WHERE id = @id`);
        
        console.log(`✅ SP name updated successfully: ${spNameData.spName}`);
        return result;
    } catch (error) {
        console.log('❌ Error in updateSPName:', error);
        throw error;
    }
}

async function deleteSPName(id) {
    try {
        console.log(`🗑️ Deleting SP name with ID: ${id}`);
        let pool = await getPool();
        const result = await pool.request()
            .input('id', sql.BigInt, id)
            .query('DELETE FROM S00_SPName WHERE id = @id');
        
        console.log(`✅ SP name deleted successfully: ${id}`);
        return result;
    } catch (error) {
        console.log('❌ Error in deleteSPName:', error);
        throw error;
    }
}

// بستن connection pool هنگام خاتمه برنامه
process.on('SIGINT', async () => {
    if (poolPromise) {
        const pool = await poolPromise;
        await pool.close();
        console.log('MSSQL connection pool closed');
    }
    process.exit(0);
});

module.exports = {
    getPool,
    checkDatabaseConnection,
    checkConnectionWithDetails,
    startConnectionMonitor,
    
    // ID Generation functions
    generateSystemId,
    generateSubSystemId,
    generateComponentId,
    generateFieldId,
    generateComponentFieldId,
    generateBaseDefinitionId,
    generateFixedValueId,
    generateSPNameId,
    
    // Bulk Insert functions
    bulkInsertComponents,
    
    // S00_system
    getSystem,
    getSystemById,
    addSystem,
    updateSystem,
    deleteSystem,
    
    // S00_subSystem
    getSubSystem,
    getSubSystemById,
    addSubSystem,
    updateSubSystem,
    deleteSubSystem,
    
    // S00_component
    getComponent,
    getComponentById,
    addComponent,
    updateComponent,
    deleteComponent,
    
    // S00_field
    getField,
    getFieldById,
    addField,
    updateField,
    deleteField,
    
    // S00_component_field
    getComponentField,
    getComponentFieldById,
    addComponentField,
    updateComponentField,
    deleteComponentField,
    
    // S00_baseDefinition
    getBaseDefinition,
    getBaseDefinitionById,
    addBaseDefinition,
    updateBaseDefinition,
    deleteBaseDefinition,
    
    // S00_fixedValue
    getFixedValue,
    getFixedValueById,
    addFixedValue,
    updateFixedValue,
    deleteFixedValue,
    
    // S00_SPName
    getSPName,
    getSPNameById,
    addSPName,
    updateSPName,
    deleteSPName,

    // Lookup functions
    getComponentTypes,
    getComponentNameTypes,
    getParentComponents,
};