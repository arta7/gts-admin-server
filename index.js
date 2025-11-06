// var Db = require('./dboperation');
// var express = require('express');
// var bodyParser = require('body-parser');
// var cors = require('cors');

// var app = express();
// var router = express.Router();

// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(bodyParser.json());
// app.use(cors());
// app.use('/api', router);

// // middleware برای لاگ کردن درخواست و پاسخ
// router.use((request, response, next) => {
//     const startTime = Date.now();
    
//     // لاگ درخواست
//     console.log('════════════════════════════════════════');
//     console.log('📨 INCOMING REQUEST:');
//     console.log(`   Method: ${request.method}`);
//     console.log(`   URL: ${request.url}`);
//     console.log(`   Time: ${new Date().toISOString()}`);
//     console.log(`   IP: ${request.ip}`);
//     console.log(`   Body:`, request.body);
//     console.log('────────────────────────────────────────');
    
//     // ذخیره تابع اصلی send
//     const originalSend = response.send;
    
//     // override تابع send برای لاگ response
//     response.send = function(data) {
//         const responseTime = Date.now() - startTime;
        
//         // لاگ پاسخ
//         console.log('📤 RESPONSE:');
//         console.log(`   Status: ${response.statusCode}`);
//         console.log(`   Time: ${responseTime}ms`);
//         console.log(`   Data Length: ${typeof data === 'string' ? data.length : JSON.stringify(data).length} chars`);
//         if (typeof data === 'string' && data.length > 200) {
//             console.log(`   Data Preview: ${data.substring(0, 200)}...`);
//         } else {
//             console.log(`   Data:`, data);
//         }
//         console.log('════════════════════════════════════════\n');
        
//         // فراخوانی تابع اصلی
//         originalSend.call(this, data);
//     };
    
//     next();
// });

// // ========== Routes برای بررسی اتصال و سلامت ==========
// router.route('/checkConnection').get(async (request, response) => {
//     try {
//         console.log('🔍 Checking database connection...');
//         const connectionStatus = await Db.checkConnectionWithDetails();
        
//         if (connectionStatus.connected) {
//             response.status(200).json({
//                 status: 'success',
//                 message: '✅ Database connection is active',
//                 details: connectionStatus
//             });
//         } else {
//             response.status(500).json({
//                 status: 'error',
//                 message: '❌ Database connection failed',
//                 error: connectionStatus.error
//             });
//         }
//     } catch (error) {
//         console.log('❌ Connection check error:', error);
//         response.status(500).json({
//             status: 'error',
//             message: 'Failed to check database connection',
//             error: error.message
//         });
//     }
// });

// router.route('/health').get(async (request, response) => {
//     try {
//         const isConnected = await Db.checkDatabaseConnection();
        
//         if (isConnected) {
//             response.status(200).json({
//                 status: 'healthy',
//                 message: '✅ Service is running normally',
//                 timestamp: new Date().toISOString(),
//                 database: 'connected'
//             });
//         } else {
//             response.status(503).json({
//                 status: 'unhealthy',
//                 message: '⚠️ Service has database connection issues',
//                 timestamp: new Date().toISOString(),
//                 database: 'disconnected'
//             });
//         }
//     } catch (error) {
//         response.status(503).json({
//             status: 'error',
//             message: 'Service health check failed',
//             error: error.message,
//             timestamp: new Date().toISOString()
//         });
//     }
// });

// router.route('/serverInfo').get((request, response) => {
//     response.json({
//         server: {
//             name: 'System Management API',
//             version: '1.0.0',
//             environment: process.env.NODE_ENV || 'development',
//             uptime: process.uptime(),
//             nodeVersion: process.version,
//             platform: process.platform
//         },
//         timestamp: new Date().toISOString()
//     });
// });

// // ========== Routes برای S00_system ==========
// router.route('/systems').get(async (request, response) => {
//     try {
//         console.log('🟢 Processing GET /systems request');
//         const systems = await Db.getSystem();
//         console.log(`🟢 GET /systems completed: ${systems.length} records`);
//         response.status(200).json(systems);
//     } catch (error) {
//         console.log('🔴 Error in GET /systems:', error);
//         response.status(500).json({error: 'Failed to fetch systems'});
//     }
// });

// router.route('/systems/:id').get(async (request, response) => {
//     try {
//         const systemId = request.params.id;
//         console.log(`🟢 Processing GET /systems/${systemId} request`);
//         const system = await Db.getSystemById(systemId);
        
//         if (system) {
//             console.log(`🟢 GET /systems/${systemId} completed: Found system "${system.name}"`);
//             response.status(200).json(system);
//         } else {
//             console.log(`🟡 GET /systems/${systemId} completed: System not found`);
//             response.status(404).json({error: 'System not found'});
//         }
//     } catch (error) {
//         console.log(`🔴 Error in GET /systems/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to fetch system'});
//     }
// });

// router.route('/systems').post(async (request, response) => {
//     try {
//         console.log('🟢 Processing POST /systems request');
//         console.log('📦 Request data:', request.body);
//         await Db.addSystem(request.body);
//         console.log('🟢 POST /systems completed: System created');
//         response.status(201).json({message: 'System created successfully'});
//     } catch (error) {
//         console.log('🔴 Error in POST /systems:', error);
//         response.status(500).json({error: 'Failed to create system'});
//     }
// });

// router.route('/systems/:id').put(async (request, response) => {
//     try {
//         const systemId = request.params.id;
//         console.log(`🟢 Processing PUT /systems/${systemId} request`);
//         const systemData = { ...request.body, id: systemId };
//         await Db.updateSystem(systemData);
//         console.log(`🟢 PUT /systems/${systemId} completed: System updated`);
//         response.status(200).json({message: 'System updated successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in PUT /systems/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to update system'});
//     }
// });

// router.route('/systems/:id').delete(async (request, response) => {
//     try {
//         const systemId = request.params.id;
//         console.log(`🟢 Processing DELETE /systems/${systemId} request`);
//         await Db.deleteSystem(systemId);
//         console.log(`🟢 DELETE /systems/${systemId} completed: System deleted`);
//         response.status(200).json({message: 'System deleted successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in DELETE /systems/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to delete system'});
//     }
// });

// // ========== Routes برای S00_subSystem ==========
// router.route('/subsystems').get(async (request, response) => {
//     try {
//         console.log('🟢 Processing GET /subsystems request');
//         const subsystems = await Db.getSubSystem();
//         console.log(`🟢 GET /subsystems completed: ${subsystems.length} records`);
//         response.status(200).json(subsystems);
//     } catch (error) {
//         console.log('🔴 Error in GET /subsystems:', error);
//         response.status(500).json({error: 'Failed to fetch subsystems'});
//     }
// });

// router.route('/subsystems/:id').get(async (request, response) => {
//     try {
//         const subsystemId = request.params.id;
//         console.log(`🟢 Processing GET /subsystems/${subsystemId} request`);
//         const subsystem = await Db.getSubSystemById(subsystemId);
        
//         if (subsystem) {
//             console.log(`🟢 GET /subsystems/${subsystemId} completed: Found subsystem "${subsystem.name}"`);
//             response.status(200).json(subsystem);
//         } else {
//             console.log(`🟡 GET /subsystems/${subsystemId} completed: SubSystem not found`);
//             response.status(404).json({error: 'SubSystem not found'});
//         }
//     } catch (error) {
//         console.log(`🔴 Error in GET /subsystems/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to fetch subsystem'});
//     }
// });

// router.route('/subsystems').post(async (request, response) => {
//     try {
//         console.log('🟢 Processing POST /subsystems request');
//         console.log('📦 Request data:', request.body);
//         await Db.addSubSystem(request.body);
//         console.log('🟢 POST /subsystems completed: SubSystem created');
//         response.status(201).json({message: 'SubSystem created successfully'});
//     } catch (error) {
//         console.log('🔴 Error in POST /subsystems:', error);
//         response.status(500).json({error: 'Failed to create subsystem'});
//     }
// });

// router.route('/subsystems/:id').put(async (request, response) => {
//     try {
//         const subsystemId = request.params.id;
//         console.log(`🟢 Processing PUT /subsystems/${subsystemId} request`);
//         const subSystemData = { ...request.body, id: subsystemId };
//         await Db.updateSubSystem(subSystemData);
//         console.log(`🟢 PUT /subsystems/${subsystemId} completed: SubSystem updated`);
//         response.status(200).json({message: 'SubSystem updated successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in PUT /subsystems/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to update subsystem'});
//     }
// });

// router.route('/subsystems/:id').delete(async (request, response) => {
//     try {
//         const subsystemId = request.params.id;
//         console.log(`🟢 Processing DELETE /subsystems/${subsystemId} request`);
//         await Db.deleteSubSystem(subsystemId);
//         console.log(`🟢 DELETE /subsystems/${subsystemId} completed: SubSystem deleted`);
//         response.status(200).json({message: 'SubSystem deleted successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in DELETE /subsystems/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to delete subsystem'});
//     }
// });

// // ========== Routes برای S00_component ==========
// router.route('/components').get(async (request, response) => {
//     try {
//         console.log('🟢 Processing GET /components request');
//         const components = await Db.getComponent();
//         console.log(`🟢 GET /components completed: ${components.length} records`);
//         response.status(200).json(components);
//     } catch (error) {
//         console.log('🔴 Error in GET /components:', error);
//         response.status(500).json({error: 'Failed to fetch components'});
//     }
// });

// router.route('/components/:id').get(async (request, response) => {
//     try {
//         const componentId = request.params.id;
//         console.log(`🟢 Processing GET /components/${componentId} request`);
//         const component = await Db.getComponentById(componentId);
        
//         if (component) {
//             console.log(`🟢 GET /components/${componentId} completed: Found component "${component.componentName}"`);
//             response.status(200).json(component);
//         } else {
//             console.log(`🟡 GET /components/${componentId} completed: Component not found`);
//             response.status(404).json({error: 'Component not found'});
//         }
//     } catch (error) {
//         console.log(`🔴 Error in GET /components/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to fetch component'});
//     }
// });

// router.route('/components').post(async (request, response) => {
//     try {
//         console.log('🟢 Processing POST /components request');
//         console.log('📦 Request data:', request.body);
//         await Db.addComponent(request.body);
//         console.log('🟢 POST /components completed: Component created');
//         response.status(201).json({message: 'Component created successfully'});
//     } catch (error) {
//         console.log('🔴 Error in POST /components:', error);
//         response.status(500).json({error: 'Failed to create component'});
//     }
// });



// // ========== Routes برای Lookup Tables ==========
// router.route('/component-types').get(async (request, response) => {
//     try {
//         console.log('🟢 Processing GET /component-types request');
//         const componentTypes = await Db.getComponentTypes();
//         console.log(`🟢 GET /component-types completed: ${componentTypes.length} records`);
//         response.status(200).json(componentTypes);
//     } catch (error) {
//         console.log('🔴 Error in GET /component-types:', error);
//         response.status(500).json({error: 'Failed to fetch component types'});
//     }
// });

// router.route('/component-name-types').get(async (request, response) => {
//     try {
//         console.log('🟢 Processing GET /component-name-types request');
//         const componentNameTypes = await Db.getComponentNameTypes();
//         console.log(`🟢 GET /component-name-types completed: ${componentNameTypes.length} records`);
//         response.status(200).json(componentNameTypes);
//     } catch (error) {
//         console.log('🔴 Error in GET /component-name-types:', error);
//         response.status(500).json({error: 'Failed to fetch component name types'});
//     }
// });

// router.route('/parent-components').get(async (request, response) => {
//     try {
//         console.log('🟢 Processing GET /parent-components request');
//         const parentComponents = await Db.getParentComponents();
//         console.log(`🟢 GET /parent-components completed: ${parentComponents.length} records`);
//         response.status(200).json(parentComponents);
//     } catch (error) {
//         console.log('🔴 Error in GET /parent-components:', error);
//         response.status(500).json({error: 'Failed to fetch parent components'});
//     }
// });

// router.route('/components/:id').put(async (request, response) => {
//     try {
//         const componentId = request.params.id;
//         console.log(`🟢 Processing PUT /components/${componentId} request`);
//         const componentData = { ...request.body, id: componentId };
//         await Db.updateComponent(componentData);
//         console.log(`🟢 PUT /components/${componentId} completed: Component updated`);
//         response.status(200).json({message: 'Component updated successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in PUT /components/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to update component'});
//     }
// });

// router.route('/components/:id').delete(async (request, response) => {
//     try {
//         const componentId = request.params.id;
//         console.log(`🟢 Processing DELETE /components/${componentId} request`);
//         await Db.deleteComponent(componentId);
//         console.log(`🟢 DELETE /components/${componentId} completed: Component deleted`);
//         response.status(200).json({message: 'Component deleted successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in DELETE /components/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to delete component'});
//     }
// });

// // ========== Routes برای S00_field ==========
// router.route('/fields').get(async (request, response) => {
//     try {
//         console.log('🟢 Processing GET /fields request');
//         const fields = await Db.getField();
//         console.log(`🟢 GET /fields completed: ${fields.length} records`);
//         response.status(200).json(fields);
//     } catch (error) {
//         console.log('🔴 Error in GET /fields:', error);
//         response.status(500).json({error: 'Failed to fetch fields'});
//     }
// });

// router.route('/fields/:id').get(async (request, response) => {
//     try {
//         const fieldId = request.params.id;
//         console.log(`🟢 Processing GET /fields/${fieldId} request`);
//         const field = await Db.getFieldById(fieldId);
        
//         if (field) {
//             console.log(`🟢 GET /fields/${fieldId} completed: Found field "${field.fieldName}"`);
//             response.status(200).json(field);
//         } else {
//             console.log(`🟡 GET /fields/${fieldId} completed: Field not found`);
//             response.status(404).json({error: 'Field not found'});
//         }
//     } catch (error) {
//         console.log(`🔴 Error in GET /fields/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to fetch field'});
//     }
// });

// router.route('/fields').post(async (request, response) => {
//     try {
//         console.log('🟢 Processing POST /fields request');
//         console.log('📦 Request data:', request.body);
//         await Db.addField(request.body);
//         console.log('🟢 POST /fields completed: Field created');
//         response.status(201).json({message: 'Field created successfully'});
//     } catch (error) {
//         console.log('🔴 Error in POST /fields:', error);
//         response.status(500).json({error: 'Failed to create field'});
//     }
// });

// router.route('/fields/:id').put(async (request, response) => {
//     try {
//         const fieldId = request.params.id;
//         console.log(`🟢 Processing PUT /fields/${fieldId} request`);
//         const fieldData = { ...request.body, id: fieldId };
//         await Db.updateField(fieldData);
//         console.log(`🟢 PUT /fields/${fieldId} completed: Field updated`);
//         response.status(200).json({message: 'Field updated successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in PUT /fields/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to update field'});
//     }
// });

// router.route('/fields/:id').delete(async (request, response) => {
//     try {
//         const fieldId = request.params.id;
//         console.log(`🟢 Processing DELETE /fields/${fieldId} request`);
//         await Db.deleteField(fieldId);
//         console.log(`🟢 DELETE /fields/${fieldId} completed: Field deleted`);
//         response.status(200).json({message: 'Field deleted successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in DELETE /fields/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to delete field'});
//     }
// });

// // ========== Routes برای S00_component_field ==========
// router.route('/component-fields').get(async (request, response) => {
//     try {
//         console.log('🟢 Processing GET /component-fields request');
//         const componentFields = await Db.getComponentField();
//         console.log(`🟢 GET /component-fields completed: ${componentFields.length} records`);
//         response.status(200).json(componentFields);
//     } catch (error) {
//         console.log('🔴 Error in GET /component-fields:', error);
//         response.status(500).json({error: 'Failed to fetch component fields'});
//     }
// });

// router.route('/component-fields/:id').get(async (request, response) => {
//     try {
//         const componentFieldId = request.params.id;
//         console.log(`🟢 Processing GET /component-fields/${componentFieldId} request`);
//         const componentField = await Db.getComponentFieldById(componentFieldId);
        
//         if (componentField) {
//             console.log(`🟢 GET /component-fields/${componentFieldId} completed: Found component field`);
//             response.status(200).json(componentField);
//         } else {
//             console.log(`🟡 GET /component-fields/${componentFieldId} completed: Component field not found`);
//             response.status(404).json({error: 'Component field not found'});
//         }
//     } catch (error) {
//         console.log(`🔴 Error in GET /component-fields/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to fetch component field'});
//     }
// });

// router.route('/component-fields').post(async (request, response) => {
//     try {
//         console.log('🟢 Processing POST /component-fields request');
//         console.log('📦 Request data:', request.body);
//         await Db.addComponentField(request.body);
//         console.log('🟢 POST /component-fields completed: Component field created');
//         response.status(201).json({message: 'Component field created successfully'});
//     } catch (error) {
//         console.log('🔴 Error in POST /component-fields:', error);
//         response.status(500).json({error: 'Failed to create component field'});
//     }
// });

// router.route('/component-fields/:id').put(async (request, response) => {
//     try {
//         const componentFieldId = request.params.id;
//         console.log(`🟢 Processing PUT /component-fields/${componentFieldId} request`);
//         const componentFieldData = { ...request.body, id: componentFieldId };
//         await Db.updateComponentField(componentFieldData);
//         console.log(`🟢 PUT /component-fields/${componentFieldId} completed: Component field updated`);
//         response.status(200).json({message: 'Component field updated successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in PUT /component-fields/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to update component field'});
//     }
// });

// router.route('/component-fields/:id').delete(async (request, response) => {
//     try {
//         const componentFieldId = request.params.id;
//         console.log(`🟢 Processing DELETE /component-fields/${componentFieldId} request`);
//         await Db.deleteComponentField(componentFieldId);
//         console.log(`🟢 DELETE /component-fields/${componentFieldId} completed: Component field deleted`);
//         response.status(200).json({message: 'Component field deleted successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in DELETE /component-fields/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to delete component field'});
//     }
// });

// // ========== Routes برای S00_baseDefinition ==========
// router.route('/base-definitions').get(async (request, response) => {
//     try {
//         console.log('🟢 Processing GET /base-definitions request');
//         const baseDefinitions = await Db.getBaseDefinition();
//         console.log(`🟢 GET /base-definitions completed: ${baseDefinitions.length} records`);
//         response.status(200).json(baseDefinitions);
//     } catch (error) {
//         console.log('🔴 Error in GET /base-definitions:', error);
//         response.status(500).json({error: 'Failed to fetch base definitions'});
//     }
// });

// router.route('/base-definitions/:id').get(async (request, response) => {
//     try {
//         const baseDefinitionId = request.params.id;
//         console.log(`🟢 Processing GET /base-definitions/${baseDefinitionId} request`);
//         const baseDefinition = await Db.getBaseDefinitionById(baseDefinitionId);
        
//         if (baseDefinition) {
//             console.log(`🟢 GET /base-definitions/${baseDefinitionId} completed: Found base definition "${baseDefinition.name}"`);
//             response.status(200).json(baseDefinition);
//         } else {
//             console.log(`🟡 GET /base-definitions/${baseDefinitionId} completed: Base definition not found`);
//             response.status(404).json({error: 'Base definition not found'});
//         }
//     } catch (error) {
//         console.log(`🔴 Error in GET /base-definitions/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to fetch base definition'});
//     }
// });

// router.route('/base-definitions').post(async (request, response) => {
//     try {
//         console.log('🟢 Processing POST /base-definitions request');
//         console.log('📦 Request data:', request.body);
//         await Db.addBaseDefinition(request.body);
//         console.log('🟢 POST /base-definitions completed: Base definition created');
//         response.status(201).json({message: 'Base definition created successfully'});
//     } catch (error) {
//         console.log('🔴 Error in POST /base-definitions:', error);
//         response.status(500).json({error: 'Failed to create base definition'});
//     }
// });

// router.route('/base-definitions/:id').put(async (request, response) => {
//     try {
//         const baseDefinitionId = request.params.id;
//         console.log(`🟢 Processing PUT /base-definitions/${baseDefinitionId} request`);
//         const baseDefinitionData = { ...request.body, id: baseDefinitionId };
//         await Db.updateBaseDefinition(baseDefinitionData);
//         console.log(`🟢 PUT /base-definitions/${baseDefinitionId} completed: Base definition updated`);
//         response.status(200).json({message: 'Base definition updated successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in PUT /base-definitions/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to update base definition'});
//     }
// });

// router.route('/base-definitions/:id').delete(async (request, response) => {
//     try {
//         const baseDefinitionId = request.params.id;
//         console.log(`🟢 Processing DELETE /base-definitions/${baseDefinitionId} request`);
//         await Db.deleteBaseDefinition(baseDefinitionId);
//         console.log(`🟢 DELETE /base-definitions/${baseDefinitionId} completed: Base definition deleted`);
//         response.status(200).json({message: 'Base definition deleted successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in DELETE /base-definitions/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to delete base definition'});
//     }
// });

// // ========== Routes برای S00_fixedValue ==========
// router.route('/fixed-values').get(async (request, response) => {
//     try {
//         console.log('🟢 Processing GET /fixed-values request');
//         const fixedValues = await Db.getFixedValue();
//         console.log(`🟢 GET /fixed-values completed: ${fixedValues.length} records`);
//         response.status(200).json(fixedValues);
//     } catch (error) {
//         console.log('🔴 Error in GET /fixed-values:', error);
//         response.status(500).json({error: 'Failed to fetch fixed values'});
//     }
// });

// router.route('/fixed-values/:id').get(async (request, response) => {
//     try {
//         const fixedValueId = request.params.id;
//         console.log(`🟢 Processing GET /fixed-values/${fixedValueId} request`);
//         const fixedValue = await Db.getFixedValueById(fixedValueId);
        
//         if (fixedValue) {
//             console.log(`🟢 GET /fixed-values/${fixedValueId} completed: Found fixed value "${fixedValue.name}"`);
//             response.status(200).json(fixedValue);
//         } else {
//             console.log(`🟡 GET /fixed-values/${fixedValueId} completed: Fixed value not found`);
//             response.status(404).json({error: 'Fixed value not found'});
//         }
//     } catch (error) {
//         console.log(`🔴 Error in GET /fixed-values/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to fetch fixed value'});
//     }
// });

// router.route('/fixed-values').post(async (request, response) => {
//     try {
//         console.log('🟢 Processing POST /fixed-values request');
//         console.log('📦 Request data:', request.body);
//         await Db.addFixedValue(request.body);
//         console.log('🟢 POST /fixed-values completed: Fixed value created');
//         response.status(201).json({message: 'Fixed value created successfully'});
//     } catch (error) {
//         console.log('🔴 Error in POST /fixed-values:', error);
//         response.status(500).json({error: 'Failed to create fixed value'});
//     }
// });

// router.route('/fixed-values/:id').put(async (request, response) => {
//     try {
//         const fixedValueId = request.params.id;
//         console.log(`🟢 Processing PUT /fixed-values/${fixedValueId} request`);
//         const fixedValueData = { ...request.body, id: fixedValueId };
//         await Db.updateFixedValue(fixedValueData);
//         console.log(`🟢 PUT /fixed-values/${fixedValueId} completed: Fixed value updated`);
//         response.status(200).json({message: 'Fixed value updated successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in PUT /fixed-values/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to update fixed value'});
//     }
// });

// router.route('/fixed-values/:id').delete(async (request, response) => {
//     try {
//         const fixedValueId = request.params.id;
//         console.log(`🟢 Processing DELETE /fixed-values/${fixedValueId} request`);
//         await Db.deleteFixedValue(fixedValueId);
//         console.log(`🟢 DELETE /fixed-values/${fixedValueId} completed: Fixed value deleted`);
//         response.status(200).json({message: 'Fixed value deleted successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in DELETE /fixed-values/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to delete fixed value'});
//     }
// });

// // ========== Routes برای S00_SPName ==========
// router.route('/spnames').get(async (request, response) => {
//     try {
//         console.log('🟢 Processing GET /spnames request');
//         const spNames = await Db.getSPName();
//         console.log(`🟢 GET /spnames completed: ${spNames.length} records`);
//         response.status(200).json(spNames);
//     } catch (error) {
//         console.log('🔴 Error in GET /spnames:', error);
//         response.status(500).json({error: 'Failed to fetch SP names'});
//     }
// });

// router.route('/spnames/:id').get(async (request, response) => {
//     try {
//         const spNameId = request.params.id;
//         console.log(`🟢 Processing GET /spnames/${spNameId} request`);
//         const spName = await Db.getSPNameById(spNameId);
        
//         if (spName) {
//             console.log(`🟢 GET /spnames/${spNameId} completed: Found SP name "${spName.spName}"`);
//             response.status(200).json(spName);
//         } else {
//             console.log(`🟡 GET /spnames/${spNameId} completed: SP name not found`);
//             response.status(404).json({error: 'SP name not found'});
//         }
//     } catch (error) {
//         console.log(`🔴 Error in GET /spnames/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to fetch SP name'});
//     }
// });

// router.route('/spnames').post(async (request, response) => {
//     try {
//         console.log('🟢 Processing POST /spnames request');
//         console.log('📦 Request data:', request.body);
//         await Db.addSPName(request.body);
//         console.log('🟢 POST /spnames completed: SP name created');
//         response.status(201).json({message: 'SP name created successfully'});
//     } catch (error) {
//         console.log('🔴 Error in POST /spnames:', error);
//         response.status(500).json({error: 'Failed to create SP name'});
//     }
// });

// router.route('/spnames/:id').put(async (request, response) => {
//     try {
//         const spNameId = request.params.id;
//         console.log(`🟢 Processing PUT /spnames/${spNameId} request`);
//         const spNameData = { ...request.body, id: spNameId };
//         await Db.updateSPName(spNameData);
//         console.log(`🟢 PUT /spnames/${spNameId} completed: SP name updated`);
//         response.status(200).json({message: 'SP name updated successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in PUT /spnames/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to update SP name'});
//     }
// });

// router.route('/spnames/:id').delete(async (request, response) => {
//     try {
//         const spNameId = request.params.id;
//         console.log(`🟢 Processing DELETE /spnames/${spNameId} request`);
//         await Db.deleteSPName(spNameId);
//         console.log(`🟢 DELETE /spnames/${spNameId} completed: SP name deleted`);
//         response.status(200).json({message: 'SP name deleted successfully'});
//     } catch (error) {
//         console.log(`🔴 Error in DELETE /spnames/${request.params.id}:`, error);
//         response.status(500).json({error: 'Failed to delete SP name'});
//     }
// });

// // Route پیش‌فرض برای صفحه اصلی
// router.route('/').get(async (request, response) => {
//     const isConnected = await Db.checkDatabaseConnection();
    
//     response.send(`
//         <html>
//             <head>
//                 <title>System Management API</title>
//                 <style>
//                     body { 
//                         font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
//                         margin: 0; 
//                         padding: 20px; 
//                         background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//                         color: #333;
//                         min-height: 100vh;
//                     }
//                     .container {
//                         max-width: 1200px;
//                         margin: 0 auto;
//                         background: white;
//                         padding: 30px;
//                         border-radius: 15px;
//                         box-shadow: 0 10px 30px rgba(0,0,0,0.2);
//                     }
//                     .header {
//                         text-align: center;
//                         margin-bottom: 30px;
//                     }
//                     .header h1 {
//                         color: #2c3e50;
//                         margin-bottom: 10px;
//                         font-size: 2.5em;
//                     }
//                     .status { 
//                         padding: 15px; 
//                         border-radius: 10px; 
//                         margin: 20px 0; 
//                         font-weight: bold;
//                         text-align: center;
//                         font-size: 1.1em;
//                     }
//                     .connected { 
//                         background: #d4edda; 
//                         color: #155724; 
//                         border: 2px solid #c3e6cb;
//                     }
//                     .disconnected { 
//                         background: #f8d7da; 
//                         color: #721c24; 
//                         border: 2px solid #f5c6cb;
//                     }
//                     .endpoint-group { 
//                         margin: 25px 0; 
//                         padding: 20px;
//                         border: 1px solid #e9ecef;
//                         border-radius: 10px;
//                         background: #f8f9fa;
//                     }
//                     .endpoint-group h4 { 
//                         color: #495057; 
//                         border-bottom: 2px solid #dee2e6; 
//                         padding-bottom: 10px;
//                         margin-top: 0;
//                     }
//                     .endpoint-list {
//                         list-style: none;
//                         padding: 0;
//                     }
//                     .endpoint-list li {
//                         padding: 8px 0;
//                         border-bottom: 1px solid #e9ecef;
//                     }
//                     .endpoint-list li:last-child {
//                         border-bottom: none;
//                     }
//                     a { 
//                         color: #007bff; 
//                         text-decoration: none; 
//                         font-weight: 500;
//                         transition: color 0.3s ease;
//                     }
//                     a:hover { 
//                         color: #0056b3; 
//                         text-decoration: underline;
//                     }
//                     .method {
//                         display: inline-block;
//                         padding: 3px 8px;
//                         border-radius: 4px;
//                         font-size: 0.8em;
//                         font-weight: bold;
//                         margin-right: 8px;
//                     }
//                     .get { background: #d4edda; color: #155724; }
//                     .post { background: #d1ecf1; color: #0c5460; }
//                     .put { background: #fff3cd; color: #856404; }
//                     .delete { background: #f8d7da; color: #721c24; }
//                     .server-info {
//                         background: #e9ecef;
//                         padding: 15px;
//                         border-radius: 8px;
//                         margin-top: 20px;
//                     }
//                 </style>
//             </head>
//             <body>
//                 <div class="container">
//                     <div class="header">
//                         <h1>🚀 System Management API</h1>
//                         <p>Complete REST API for managing system configuration tables</p>
//                     </div>
                    
//                     <div class="status ${isConnected ? 'connected' : 'disconnected'}">
//                         📊 Database Status: ${isConnected ? '✅ Connected' : '❌ Disconnected'}
//                     </div>
                    
//                     <h3>📋 Available Endpoints:</h3>
                    
//                     <div class="endpoint-group">
//                         <h4>🔧 System Management</h4>
//                         <ul class="endpoint-list">
//                             <li><span class="method get">GET</span> <a href="/api/systems" target="_blank">/api/systems</a> - Get all systems</li>
//                             <li><span class="method get">GET</span> /api/systems/:id - Get system by ID</li>
//                             <li><span class="method post">POST</span> /api/systems - Create new system</li>
//                             <li><span class="method put">PUT</span> /api/systems/:id - Update system</li>
//                             <li><span class="method delete">DELETE</span> /api/systems/:id - Delete system</li>
//                         </ul>
//                     </div>

//                     <div class="endpoint-group">
//                         <h4>🔧 SubSystem Management</h4>
//                         <ul class="endpoint-list">
//                             <li><span class="method get">GET</span> <a href="/api/subsystems" target="_blank">/api/subsystems</a> - Get all subsystems</li>
//                             <li><span class="method get">GET</span> /api/subsystems/:id - Get subsystem by ID</li>
//                             <li><span class="method post">POST</span> /api/subsystems - Create new subsystem</li>
//                             <li><span class="method put">PUT</span> /api/subsystems/:id - Update subsystem</li>
//                             <li><span class="method delete">DELETE</span> /api/subsystems/:id - Delete subsystem</li>
//                         </ul>
//                     </div>

//                     <div class="endpoint-group">
//                         <h4>🔧 Component Management</h4>
//                         <ul class="endpoint-list">
//                             <li><span class="method get">GET</span> <a href="/api/components" target="_blank">/api/components</a> - Get all components</li>
//                             <li><span class="method get">GET</span> /api/components/:id - Get component by ID</li>
//                             <li><span class="method post">POST</span> /api/components - Create new component</li>
//                             <li><span class="method put">PUT</span> /api/components/:id - Update component</li>
//                             <li><span class="method delete">DELETE</span> /api/components/:id - Delete component</li>
//                         </ul>
//                     </div>

//                     <div class="endpoint-group">
//                         <h4>🔧 Field Management</h4>
//                         <ul class="endpoint-list">
//                             <li><span class="method get">GET</span> <a href="/api/fields" target="_blank">/api/fields</a> - Get all fields</li>
//                             <li><span class="method get">GET</span> /api/fields/:id - Get field by ID</li>
//                             <li><span class="method post">POST</span> /api/fields - Create new field</li>
//                             <li><span class="method put">PUT</span> /api/fields/:id - Update field</li>
//                             <li><span class="method delete">DELETE</span> /api/fields/:id - Delete field</li>
//                         </ul>
//                     </div>

//                     <div class="endpoint-group">
//                         <h4>🔧 Component Field Management</h4>
//                         <ul class="endpoint-list">
//                             <li><span class="method get">GET</span> <a href="/api/component-fields" target="_blank">/api/component-fields</a> - Get all component fields</li>
//                             <li><span class="method get">GET</span> /api/component-fields/:id - Get component field by ID</li>
//                             <li><span class="method post">POST</span> /api/component-fields - Create new component field</li>
//                             <li><span class="method put">PUT</span> /api/component-fields/:id - Update component field</li>
//                             <li><span class="method delete">DELETE</span> /api/component-fields/:id - Delete component field</li>
//                         </ul>
//                     </div>

//                     <div class="endpoint-group">
//                         <h4>🔧 Base Definition Management</h4>
//                         <ul class="endpoint-list">
//                             <li><span class="method get">GET</span> <a href="/api/base-definitions" target="_blank">/api/base-definitions</a> - Get all base definitions</li>
//                             <li><span class="method get">GET</span> /api/base-definitions/:id - Get base definition by ID</li>
//                             <li><span class="method post">POST</span> /api/base-definitions - Create new base definition</li>
//                             <li><span class="method put">PUT</span> /api/base-definitions/:id - Update base definition</li>
//                             <li><span class="method delete">DELETE</span> /api/base-definitions/:id - Delete base definition</li>
//                         </ul>
//                     </div>

//                     <div class="endpoint-group">
//                         <h4>🔧 Fixed Value Management</h4>
//                         <ul class="endpoint-list">
//                             <li><span class="method get">GET</span> <a href="/api/fixed-values" target="_blank">/api/fixed-values</a> - Get all fixed values</li>
//                             <li><span class="method get">GET</span> /api/fixed-values/:id - Get fixed value by ID</li>
//                             <li><span class="method post">POST</span> /api/fixed-values - Create new fixed value</li>
//                             <li><span class="method put">PUT</span> /api/fixed-values/:id - Update fixed value</li>
//                             <li><span class="method delete">DELETE</span> /api/fixed-values/:id - Delete fixed value</li>
//                         </ul>
//                     </div>

//                     <div class="endpoint-group">
//                         <h4>🔧 SP Name Management</h4>
//                         <ul class="endpoint-list">
//                             <li><span class="method get">GET</span> <a href="/api/spnames" target="_blank">/api/spnames</a> - Get all SP names</li>
//                             <li><span class="method get">GET</span> /api/spnames/:id - Get SP name by ID</li>
//                             <li><span class="method post">POST</span> /api/spnames - Create new SP name</li>
//                             <li><span class="method put">PUT</span> /api/spnames/:id - Update SP name</li>
//                             <li><span class="method delete">DELETE</span> /api/spnames/:id - Delete SP name</li>
//                         </ul>
//                     </div>

//                     <div class="endpoint-group">
//                         <h4>🔍 Utility Endpoints</h4>
//                         <ul class="endpoint-list">
//                             <li><span class="method get">GET</span> <a href="/api/checkConnection" target="_blank">/api/checkConnection</a> - Detailed database connection info</li>
//                             <li><span class="method get">GET</span> <a href="/api/health" target="_blank">/api/health</a> - Service health check</li>
//                             <li><span class="method get">GET</span> <a href="/api/serverInfo" target="_blank">/api/serverInfo</a> - Server information</li>
//                         </ul>
//                     </div>

//                     <div class="server-info">
//                         <p><strong>🕒 Server Time:</strong> ${new Date().toString()}</p>
//                         <p><strong>🌐 API Base URL:</strong> http://localhost:8090/api</p>
//                         <p><strong>📚 Total Endpoints:</strong> 50+ REST endpoints available</p>
//                     </div>
//                 </div>
//             </body>
//         </html>
//     `);
// });

// // هندل کردن خطای 404
// router.use('*', (request, response) => {
//     console.log(`🔴 404 - Endpoint not found: ${request.originalUrl}`);
//     response.status(404).json({
//         error: 'Endpoint not found',
//         message: `The requested endpoint ${request.originalUrl} does not exist`,
//         availableEndpoints: [
//             'GET /api/checkConnection',
//             'GET /api/health', 
//             'GET /api/serverInfo',
//             'GET /api/systems',
//             'GET /api/subsystems',
//             'GET /api/components',
//             'GET /api/fields',
//             'GET /api/component-fields',
//             'GET /api/base-definitions',
//             'GET /api/fixed-values',
//             'GET /api/spnames'
//         ]
//     });
// });

// // هندل کردن خطاهای سرور
// app.use((error, request, response, next) => {
//     console.log('🔴 Server Error:', error);
//     response.status(500).json({
//         error: 'Internal Server Error',
//         message: 'Something went wrong on the server',
//         timestamp: new Date().toISOString()
//     });
// });

// // شروع مانیتورینگ اتصال هنگام راه‌اندازی سرور
// async function initializeServer() {
//     try {
//         console.log('🚀 Starting System Management API Server...');
//         console.log('🔍 Initializing database connection...');
        
//         // چک کردن اتصال اولیه
//         const connectionStatus = await Db.checkConnectionWithDetails();
        
//         if (connectionStatus.connected) {
//             console.log('✅ Database connection established successfully');
//             console.log('📅 Server Time:', connectionStatus.serverTime);
//         } else {
//             console.log('⚠️ Warning: Database connection failed on startup');
//         }
        
//         // شروع مانیتورینگ دوره‌ای
//         // Db.startConnectionMonitor(60000); // هر 1 دقیقه چک کند
        
//     } catch (error) {
//         console.log('❌ Server initialization error:', error);
//     }
// }

// var port = process.env.PORT || 8090;
// app.listen(port, () => {
//     console.log('🎉 System Management API is running at http://localhost:' + port);
//     console.log('📊 Check http://localhost:' + port + '/api for API status');
//     console.log('📝 All requests will be logged with detailed information');
    
//     // راه‌اندازی سرور
//     initializeServer();
// });

// index.js - کامل با API bulk insert
var Db = require('./dboperation');
var express = require('express');
var bodyParser = require('body-parser');
var cors = require('cors');

var app = express();
var router = express.Router();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());
app.use('/api', router);

// middleware برای لاگ کردن درخواست و پاسخ
router.use((request, response, next) => {
    const startTime = Date.now();
    
    // لاگ درخواست
    console.log('════════════════════════════════════════');
    console.log('📨 INCOMING REQUEST:');
    console.log(`   Method: ${request.method}`);
    console.log(`   URL: ${request.url}`);
    console.log(`   Time: ${new Date().toISOString()}`);
    console.log(`   IP: ${request.ip}`);
    console.log(`   Body:`, request.body);
    console.log('────────────────────────────────────────');
    
    // ذخیره تابع اصلی send
    const originalSend = response.send;
    
    // override تابع send برای لاگ response
    response.send = function(data) {
        const responseTime = Date.now() - startTime;
        
        // لاگ پاسخ
        console.log('📤 RESPONSE:');
        console.log(`   Status: ${response.statusCode}`);
        console.log(`   Time: ${responseTime}ms`);
        console.log(`   Data Length: ${typeof data === 'string' ? data.length : JSON.stringify(data).length} chars`);
        if (typeof data === 'string' && data.length > 200) {
            console.log(`   Data Preview: ${data.substring(0, 200)}...`);
        } else {
            console.log(`   Data:`, data);
        }
        console.log('════════════════════════════════════════\n');
        
        // فراخوانی تابع اصلی
        originalSend.call(this, data);
    };
    
    next();
});

// ========== Routes برای بررسی اتصال و سلامت ==========
router.route('/checkConnection').get(async (request, response) => {
    try {
        console.log('🔍 Checking database connection...');
        const connectionStatus = await Db.checkConnectionWithDetails();
        
        if (connectionStatus.connected) {
            response.status(200).json({
                status: 'success',
                message: '✅ Database connection is active',
                details: connectionStatus
            });
        } else {
            response.status(500).json({
                status: 'error',
                message: '❌ Database connection failed',
                error: connectionStatus.error
            });
        }
    } catch (error) {
        console.log('❌ Connection check error:', error);
        response.status(500).json({
            status: 'error',
            message: 'Failed to check database connection',
            error: error.message
        });
    }
});

router.route('/health').get(async (request, response) => {
    try {
        const isConnected = await Db.checkDatabaseConnection();
        
        if (isConnected) {
            response.status(200).json({
                status: 'healthy',
                message: '✅ Service is running normally',
                timestamp: new Date().toISOString(),
                database: 'connected'
            });
        } else {
            response.status(503).json({
                status: 'unhealthy',
                message: '⚠️ Service has database connection issues',
                timestamp: new Date().toISOString(),
                database: 'disconnected'
            });
        }
    } catch (error) {
        response.status(503).json({
            status: 'error',
            message: 'Service health check failed',
            error: error.message,
            timestamp: new Date().toISOString()
        });
    }
});

router.route('/serverInfo').get((request, response) => {
    response.json({
        server: {
            name: 'System Management API',
            version: '1.0.0',
            environment: process.env.NODE_ENV || 'development',
            uptime: process.uptime(),
            nodeVersion: process.version,
            platform: process.platform
        },
        timestamp: new Date().toISOString()
    });
});

// ========== Routes جدید برای Bulk Insert ==========
router.route('/components/bulk-import').post(async (request, response) => {
    try {
        console.log('🟢 Processing POST /components/bulk-import request');
        console.log(`📥 Received ${request.body.length} components for bulk import`);
        
        if (!request.body || !Array.isArray(request.body) || request.body.length === 0) {
            return response.status(400).json({
                error: 'Invalid data',
                message: 'Request body must be a non-empty array of components'
            });
        }

        const result = await Db.bulkInsertComponents(request.body);
        
        console.log(`🎉 Bulk import completed: ${result.success} successful, ${result.failed} failed`);
        
        response.status(200).json({
            message: 'Bulk import completed',
            summary: {
                total: request.body.length,
                success: result.success,
                failed: result.failed
            },
            details: result
        });
        
    } catch (error) {
        console.log('🔴 Error in POST /components/bulk-import:', error);
        response.status(500).json({
            error: 'Bulk import failed',
            message: error.message
        });
    }
});

// ========== Routes برای S00_system ==========
router.route('/systems').get(async (request, response) => {
    try {
        console.log('🟢 Processing GET /systems request');
        const systems = await Db.getSystem();
        console.log(`🟢 GET /systems completed: ${systems.length} records`);
        response.status(200).json(systems);
    } catch (error) {
        console.log('🔴 Error in GET /systems:', error);
        response.status(500).json({error: 'Failed to fetch systems'});
    }
});

router.route('/systems/:id').get(async (request, response) => {
    try {
        const systemId = request.params.id;
        console.log(`🟢 Processing GET /systems/${systemId} request`);
        const system = await Db.getSystemById(systemId);
        
        if (system) {
            console.log(`🟢 GET /systems/${systemId} completed: Found system "${system.name}"`);
            response.status(200).json(system);
        } else {
            console.log(`🟡 GET /systems/${systemId} completed: System not found`);
            response.status(404).json({error: 'System not found'});
        }
    } catch (error) {
        console.log(`🔴 Error in GET /systems/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to fetch system'});
    }
});

router.route('/systems').post(async (request, response) => {
    try {
        console.log('🟢 Processing POST /systems request');
        console.log('📦 Request data:', request.body);
        await Db.addSystem(request.body);
        console.log('🟢 POST /systems completed: System created');
        response.status(201).json({message: 'System created successfully'});
    } catch (error) {
        console.log('🔴 Error in POST /systems:', error);
        response.status(500).json({error: 'Failed to create system'});
    }
});

router.route('/systems/:id').put(async (request, response) => {
    try {
        const systemId = request.params.id;
        console.log(`🟢 Processing PUT /systems/${systemId} request`);
        const systemData = { ...request.body, id: systemId };
        await Db.updateSystem(systemData);
        console.log(`🟢 PUT /systems/${systemId} completed: System updated`);
        response.status(200).json({message: 'System updated successfully'});
    } catch (error) {
        console.log(`🔴 Error in PUT /systems/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to update system'});
    }
});

router.route('/systems/:id').delete(async (request, response) => {
    try {
        const systemId = request.params.id;
        console.log(`🟢 Processing DELETE /systems/${systemId} request`);
        await Db.deleteSystem(systemId);
        console.log(`🟢 DELETE /systems/${systemId} completed: System deleted`);
        response.status(200).json({message: 'System deleted successfully'});
    } catch (error) {
        console.log(`🔴 Error in DELETE /systems/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to delete system'});
    }
});

// ========== Routes برای S00_subSystem ==========
router.route('/subsystems').get(async (request, response) => {
    try {
        console.log('🟢 Processing GET /subsystems request');
        const subsystems = await Db.getSubSystem();
        console.log(`🟢 GET /subsystems completed: ${subsystems.length} records`);
        response.status(200).json(subsystems);
    } catch (error) {
        console.log('🔴 Error in GET /subsystems:', error);
        response.status(500).json({error: 'Failed to fetch subsystems'});
    }
});

router.route('/subsystems/:id').get(async (request, response) => {
    try {
        const subsystemId = request.params.id;
        console.log(`🟢 Processing GET /subsystems/${subsystemId} request`);
        const subsystem = await Db.getSubSystemById(subsystemId);
        
        if (subsystem) {
            console.log(`🟢 GET /subsystems/${subsystemId} completed: Found subsystem "${subsystem.name}"`);
            response.status(200).json(subsystem);
        } else {
            console.log(`🟡 GET /subsystems/${subsystemId} completed: SubSystem not found`);
            response.status(404).json({error: 'SubSystem not found'});
        }
    } catch (error) {
        console.log(`🔴 Error in GET /subsystems/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to fetch subsystem'});
    }
});

router.route('/subsystems').post(async (request, response) => {
    try {
        console.log('🟢 Processing POST /subsystems request');
        console.log('📦 Request data:', request.body);
        await Db.addSubSystem(request.body);
        console.log('🟢 POST /subsystems completed: SubSystem created');
        response.status(201).json({message: 'SubSystem created successfully'});
    } catch (error) {
        console.log('🔴 Error in POST /subsystems:', error);
        response.status(500).json({error: 'Failed to create subsystem'});
    }
});

router.route('/subsystems/:id').put(async (request, response) => {
    try {
        const subsystemId = request.params.id;
        console.log(`🟢 Processing PUT /subsystems/${subsystemId} request`);
        const subSystemData = { ...request.body, id: subsystemId };
        await Db.updateSubSystem(subSystemData);
        console.log(`🟢 PUT /subsystems/${subsystemId} completed: SubSystem updated`);
        response.status(200).json({message: 'SubSystem updated successfully'});
    } catch (error) {
        console.log(`🔴 Error in PUT /subsystems/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to update subsystem'});
    }
});

router.route('/subsystems/:id').delete(async (request, response) => {
    try {
        const subsystemId = request.params.id;
        console.log(`🟢 Processing DELETE /subsystems/${subsystemId} request`);
        await Db.deleteSubSystem(subsystemId);
        console.log(`🟢 DELETE /subsystems/${subsystemId} completed: SubSystem deleted`);
        response.status(200).json({message: 'SubSystem deleted successfully'});
    } catch (error) {
        console.log(`🔴 Error in DELETE /subsystems/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to delete subsystem'});
    }
});

// ========== Routes برای S00_component ==========
router.route('/components').get(async (request, response) => {
    try {
        console.log('🟢 Processing GET /components request');
        const components = await Db.getComponent();
        console.log(`🟢 GET /components completed: ${components.length} records`);
        response.status(200).json(components);
    } catch (error) {
        console.log('🔴 Error in GET /components:', error);
        response.status(500).json({error: 'Failed to fetch components'});
    }
});

router.route('/components/:id').get(async (request, response) => {
    try {
        const componentId = request.params.id;
        console.log(`🟢 Processing GET /components/${componentId} request`);
        const component = await Db.getComponentById(componentId);
        
        if (component) {
            console.log(`🟢 GET /components/${componentId} completed: Found component "${component.componentName}"`);
            response.status(200).json(component);
        } else {
            console.log(`🟡 GET /components/${componentId} completed: Component not found`);
            response.status(404).json({error: 'Component not found'});
        }
    } catch (error) {
        console.log(`🔴 Error in GET /components/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to fetch component'});
    }
});

router.route('/components').post(async (request, response) => {
    try {
        console.log('🟢 Processing POST /components request');
        console.log('📦 Request data:', request.body);
        await Db.addComponent(request.body);
        console.log('🟢 POST /components completed: Component created');
        response.status(201).json({message: 'Component created successfully'});
    } catch (error) {
        console.log('🔴 Error in POST /components:', error);
        response.status(500).json({error: 'Failed to create component'});
    }
});

router.route('/components/:id').put(async (request, response) => {
    try {
        const componentId = request.params.id;
        console.log(`🟢 Processing PUT /components/${componentId} request`);
        const componentData = { ...request.body, id: componentId };
        await Db.updateComponent(componentData);
        console.log(`🟢 PUT /components/${componentId} completed: Component updated`);
        response.status(200).json({message: 'Component updated successfully'});
    } catch (error) {
        console.log(`🔴 Error in PUT /components/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to update component'});
    }
});

router.route('/components/:id').delete(async (request, response) => {
    try {
        const componentId = request.params.id;
        console.log(`🟢 Processing DELETE /components/${componentId} request`);
        await Db.deleteComponent(componentId);
        console.log(`🟢 DELETE /components/${componentId} completed: Component deleted`);
        response.status(200).json({message: 'Component deleted successfully'});
    } catch (error) {
        console.log(`🔴 Error in DELETE /components/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to delete component'});
    }
});

// ========== Routes برای Lookup Tables ==========
router.route('/component-types').get(async (request, response) => {
    try {
        console.log('🟢 Processing GET /component-types request');
        const componentTypes = await Db.getComponentTypes();
        console.log(`🟢 GET /component-types completed: ${componentTypes.length} records`);
        response.status(200).json(componentTypes);
    } catch (error) {
        console.log('🔴 Error in GET /component-types:', error);
        response.status(500).json({error: 'Failed to fetch component types'});
    }
});

router.route('/component-name-types').get(async (request, response) => {
    try {
        console.log('🟢 Processing GET /component-name-types request');
        const componentNameTypes = await Db.getComponentNameTypes();
        console.log(`🟢 GET /component-name-types completed: ${componentNameTypes.length} records`);
        response.status(200).json(componentNameTypes);
    } catch (error) {
        console.log('🔴 Error in GET /component-name-types:', error);
        response.status(500).json({error: 'Failed to fetch component name types'});
    }
});

router.route('/parent-components').get(async (request, response) => {
    try {
        console.log('🟢 Processing GET /parent-components request');
        const parentComponents = await Db.getParentComponents();
        console.log(`🟢 GET /parent-components completed: ${parentComponents.length} records`);
        response.status(200).json(parentComponents);
    } catch (error) {
        console.log('🔴 Error in GET /parent-components:', error);
        response.status(500).json({error: 'Failed to fetch parent components'});
    }
});

// [بقیه routes بدون تغییر مانند قبل]

// ========== Routes برای S00_field ==========
router.route('/fields').get(async (request, response) => {
    try {
        console.log('🟢 Processing GET /fields request');
        const fields = await Db.getField();
        console.log(`🟢 GET /fields completed: ${fields.length} records`);
        response.status(200).json(fields);
    } catch (error) {
        console.log('🔴 Error in GET /fields:', error);
        response.status(500).json({error: 'Failed to fetch fields'});
    }
});

router.route('/fields/:id').get(async (request, response) => {
    try {
        const fieldId = request.params.id;
        console.log(`🟢 Processing GET /fields/${fieldId} request`);
        const field = await Db.getFieldById(fieldId);
        
        if (field) {
            console.log(`🟢 GET /fields/${fieldId} completed: Found field "${field.fieldName}"`);
            response.status(200).json(field);
        } else {
            console.log(`🟡 GET /fields/${fieldId} completed: Field not found`);
            response.status(404).json({error: 'Field not found'});
        }
    } catch (error) {
        console.log(`🔴 Error in GET /fields/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to fetch field'});
    }
});

router.route('/fields').post(async (request, response) => {
    try {
        console.log('🟢 Processing POST /fields request');
        console.log('📦 Request data:', request.body);
        await Db.addField(request.body);
        console.log('🟢 POST /fields completed: Field created');
        response.status(201).json({message: 'Field created successfully'});
    } catch (error) {
        console.log('🔴 Error in POST /fields:', error);
        response.status(500).json({error: 'Failed to create field'});
    }
});

router.route('/fields/:id').put(async (request, response) => {
    try {
        const fieldId = request.params.id;
        console.log(`🟢 Processing PUT /fields/${fieldId} request`);
        const fieldData = { ...request.body, id: fieldId };
        await Db.updateField(fieldData);
        console.log(`🟢 PUT /fields/${fieldId} completed: Field updated`);
        response.status(200).json({message: 'Field updated successfully'});
    } catch (error) {
        console.log(`🔴 Error in PUT /fields/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to update field'});
    }
});

router.route('/fields/:id').delete(async (request, response) => {
    try {
        const fieldId = request.params.id;
        console.log(`🟢 Processing DELETE /fields/${fieldId} request`);
        await Db.deleteField(fieldId);
        console.log(`🟢 DELETE /fields/${fieldId} completed: Field deleted`);
        response.status(200).json({message: 'Field deleted successfully'});
    } catch (error) {
        console.log(`🔴 Error in DELETE /fields/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to delete field'});
    }
});

// ========== Routes برای S00_component_field ==========
router.route('/component-fields').get(async (request, response) => {
    try {
        console.log('🟢 Processing GET /component-fields request');
        const componentFields = await Db.getComponentField();
        console.log(`🟢 GET /component-fields completed: ${componentFields.length} records`);
        response.status(200).json(componentFields);
    } catch (error) {
        console.log('🔴 Error in GET /component-fields:', error);
        response.status(500).json({error: 'Failed to fetch component fields'});
    }
});

router.route('/component-fields/:id').get(async (request, response) => {
    try {
        const componentFieldId = request.params.id;
        console.log(`🟢 Processing GET /component-fields/${componentFieldId} request`);
        const componentField = await Db.getComponentFieldById(componentFieldId);
        
        if (componentField) {
            console.log(`🟢 GET /component-fields/${componentFieldId} completed: Found component field`);
            response.status(200).json(componentField);
        } else {
            console.log(`🟡 GET /component-fields/${componentFieldId} completed: Component field not found`);
            response.status(404).json({error: 'Component field not found'});
        }
    } catch (error) {
        console.log(`🔴 Error in GET /component-fields/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to fetch component field'});
    }
});

router.route('/component-fields').post(async (request, response) => {
    try {
        console.log('🟢 Processing POST /component-fields request');
        console.log('📦 Request data:', request.body);
        await Db.addComponentField(request.body);
        console.log('🟢 POST /component-fields completed: Component field created');
        response.status(201).json({message: 'Component field created successfully'});
    } catch (error) {
        console.log('🔴 Error in POST /component-fields:', error);
        response.status(500).json({error: 'Failed to create component field'});
    }
});

router.route('/component-fields/:id').put(async (request, response) => {
    try {
        const componentFieldId = request.params.id;
        console.log(`🟢 Processing PUT /component-fields/${componentFieldId} request`);
        const componentFieldData = { ...request.body, id: componentFieldId };
        await Db.updateComponentField(componentFieldData);
        console.log(`🟢 PUT /component-fields/${componentFieldId} completed: Component field updated`);
        response.status(200).json({message: 'Component field updated successfully'});
    } catch (error) {
        console.log(`🔴 Error in PUT /component-fields/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to update component field'});
    }
});

router.route('/component-fields/:id').delete(async (request, response) => {
    try {
        const componentFieldId = request.params.id;
        console.log(`🟢 Processing DELETE /component-fields/${componentFieldId} request`);
        await Db.deleteComponentField(componentFieldId);
        console.log(`🟢 DELETE /component-fields/${componentFieldId} completed: Component field deleted`);
        response.status(200).json({message: 'Component field deleted successfully'});
    } catch (error) {
        console.log(`🔴 Error in DELETE /component-fields/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to delete component field'});
    }
});

// ========== Routes برای S00_baseDefinition ==========
router.route('/base-definitions').get(async (request, response) => {
    try {
        console.log('🟢 Processing GET /base-definitions request');
        const baseDefinitions = await Db.getBaseDefinition();
        console.log(`🟢 GET /base-definitions completed: ${baseDefinitions.length} records`);
        response.status(200).json(baseDefinitions);
    } catch (error) {
        console.log('🔴 Error in GET /base-definitions:', error);
        response.status(500).json({error: 'Failed to fetch base definitions'});
    }
});

router.route('/base-definitions/:id').get(async (request, response) => {
    try {
        const baseDefinitionId = request.params.id;
        console.log(`🟢 Processing GET /base-definitions/${baseDefinitionId} request`);
        const baseDefinition = await Db.getBaseDefinitionById(baseDefinitionId);
        
        if (baseDefinition) {
            console.log(`🟢 GET /base-definitions/${baseDefinitionId} completed: Found base definition "${baseDefinition.name}"`);
            response.status(200).json(baseDefinition);
        } else {
            console.log(`🟡 GET /base-definitions/${baseDefinitionId} completed: Base definition not found`);
            response.status(404).json({error: 'Base definition not found'});
        }
    } catch (error) {
        console.log(`🔴 Error in GET /base-definitions/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to fetch base definition'});
    }
});

router.route('/base-definitions').post(async (request, response) => {
    try {
        console.log('🟢 Processing POST /base-definitions request');
        console.log('📦 Request data:', request.body);
        await Db.addBaseDefinition(request.body);
        console.log('🟢 POST /base-definitions completed: Base definition created');
        response.status(201).json({message: 'Base definition created successfully'});
    } catch (error) {
        console.log('🔴 Error in POST /base-definitions:', error);
        response.status(500).json({error: 'Failed to create base definition'});
    }
});

router.route('/base-definitions/:id').put(async (request, response) => {
    try {
        const baseDefinitionId = request.params.id;
        console.log(`🟢 Processing PUT /base-definitions/${baseDefinitionId} request`);
        const baseDefinitionData = { ...request.body, id: baseDefinitionId };
        await Db.updateBaseDefinition(baseDefinitionData);
        console.log(`🟢 PUT /base-definitions/${baseDefinitionId} completed: Base definition updated`);
        response.status(200).json({message: 'Base definition updated successfully'});
    } catch (error) {
        console.log(`🔴 Error in PUT /base-definitions/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to update base definition'});
    }
});

router.route('/base-definitions/:id').delete(async (request, response) => {
    try {
        const baseDefinitionId = request.params.id;
        console.log(`🟢 Processing DELETE /base-definitions/${baseDefinitionId} request`);
        await Db.deleteBaseDefinition(baseDefinitionId);
        console.log(`🟢 DELETE /base-definitions/${baseDefinitionId} completed: Base definition deleted`);
        response.status(200).json({message: 'Base definition deleted successfully'});
    } catch (error) {
        console.log(`🔴 Error in DELETE /base-definitions/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to delete base definition'});
    }
});

// ========== Routes برای S00_fixedValue ==========
router.route('/fixed-values').get(async (request, response) => {
    try {
        console.log('🟢 Processing GET /fixed-values request');
        const fixedValues = await Db.getFixedValue();
        console.log(`🟢 GET /fixed-values completed: ${fixedValues.length} records`);
        response.status(200).json(fixedValues);
    } catch (error) {
        console.log('🔴 Error in GET /fixed-values:', error);
        response.status(500).json({error: 'Failed to fetch fixed values'});
    }
});

router.route('/fixed-values/:id').get(async (request, response) => {
    try {
        const fixedValueId = request.params.id;
        console.log(`🟢 Processing GET /fixed-values/${fixedValueId} request`);
        const fixedValue = await Db.getFixedValueById(fixedValueId);
        
        if (fixedValue) {
            console.log(`🟢 GET /fixed-values/${fixedValueId} completed: Found fixed value "${fixedValue.name}"`);
            response.status(200).json(fixedValue);
        } else {
            console.log(`🟡 GET /fixed-values/${fixedValueId} completed: Fixed value not found`);
            response.status(404).json({error: 'Fixed value not found'});
        }
    } catch (error) {
        console.log(`🔴 Error in GET /fixed-values/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to fetch fixed value'});
    }
});

router.route('/fixed-values').post(async (request, response) => {
    try {
        console.log('🟢 Processing POST /fixed-values request');
        console.log('📦 Request data:', request.body);
        await Db.addFixedValue(request.body);
        console.log('🟢 POST /fixed-values completed: Fixed value created');
        response.status(201).json({message: 'Fixed value created successfully'});
    } catch (error) {
        console.log('🔴 Error in POST /fixed-values:', error);
        response.status(500).json({error: 'Failed to create fixed value'});
    }
});

router.route('/fixed-values/:id').put(async (request, response) => {
    try {
        const fixedValueId = request.params.id;
        console.log(`🟢 Processing PUT /fixed-values/${fixedValueId} request`);
        const fixedValueData = { ...request.body, id: fixedValueId };
        await Db.updateFixedValue(fixedValueData);
        console.log(`🟢 PUT /fixed-values/${fixedValueId} completed: Fixed value updated`);
        response.status(200).json({message: 'Fixed value updated successfully'});
    } catch (error) {
        console.log(`🔴 Error in PUT /fixed-values/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to update fixed value'});
    }
});

router.route('/fixed-values/:id').delete(async (request, response) => {
    try {
        const fixedValueId = request.params.id;
        console.log(`🟢 Processing DELETE /fixed-values/${fixedValueId} request`);
        await Db.deleteFixedValue(fixedValueId);
        console.log(`🟢 DELETE /fixed-values/${fixedValueId} completed: Fixed value deleted`);
        response.status(200).json({message: 'Fixed value deleted successfully'});
    } catch (error) {
        console.log(`🔴 Error in DELETE /fixed-values/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to delete fixed value'});
    }
});

// ========== Routes برای S00_SPName ==========
router.route('/spnames').get(async (request, response) => {
    try {
        console.log('🟢 Processing GET /spnames request');
        const spNames = await Db.getSPName();
        console.log(`🟢 GET /spnames completed: ${spNames.length} records`);
        response.status(200).json(spNames);
    } catch (error) {
        console.log('🔴 Error in GET /spnames:', error);
        response.status(500).json({error: 'Failed to fetch SP names'});
    }
});

router.route('/spnames/:id').get(async (request, response) => {
    try {
        const spNameId = request.params.id;
        console.log(`🟢 Processing GET /spnames/${spNameId} request`);
        const spName = await Db.getSPNameById(spNameId);
        
        if (spName) {
            console.log(`🟢 GET /spnames/${spNameId} completed: Found SP name "${spName.spName}"`);
            response.status(200).json(spName);
        } else {
            console.log(`🟡 GET /spnames/${spNameId} completed: SP name not found`);
            response.status(404).json({error: 'SP name not found'});
        }
    } catch (error) {
        console.log(`🔴 Error in GET /spnames/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to fetch SP name'});
    }
});

router.route('/spnames').post(async (request, response) => {
    try {
        console.log('🟢 Processing POST /spnames request');
        console.log('📦 Request data:', request.body);
        await Db.addSPName(request.body);
        console.log('🟢 POST /spnames completed: SP name created');
        response.status(201).json({message: 'SP name created successfully'});
    } catch (error) {
        console.log('🔴 Error in POST /spnames:', error);
        response.status(500).json({error: 'Failed to create SP name'});
    }
});

router.route('/spnames/:id').put(async (request, response) => {
    try {
        const spNameId = request.params.id;
        console.log(`🟢 Processing PUT /spnames/${spNameId} request`);
        const spNameData = { ...request.body, id: spNameId };
        await Db.updateSPName(spNameData);
        console.log(`🟢 PUT /spnames/${spNameId} completed: SP name updated`);
        response.status(200).json({message: 'SP name updated successfully'});
    } catch (error) {
        console.log(`🔴 Error in PUT /spnames/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to update SP name'});
    }
});

router.route('/spnames/:id').delete(async (request, response) => {
    try {
        const spNameId = request.params.id;
        console.log(`🟢 Processing DELETE /spnames/${spNameId} request`);
        await Db.deleteSPName(spNameId);
        console.log(`🟢 DELETE /spnames/${spNameId} completed: SP name deleted`);
        response.status(200).json({message: 'SP name deleted successfully'});
    } catch (error) {
        console.log(`🔴 Error in DELETE /spnames/${request.params.id}:`, error);
        response.status(500).json({error: 'Failed to delete SP name'});
    }
});

// Route پیش‌فرض برای صفحه اصلی
router.route('/').get(async (request, response) => {
    const isConnected = await Db.checkDatabaseConnection();
    
    response.send(`
        <html>
            <head>
                <title>System Management API</title>
                <style>
                    body { 
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                        margin: 0; 
                        padding: 20px; 
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: #333;
                        min-height: 100vh;
                    }
                    .container {
                        max-width: 1200px;
                        margin: 0 auto;
                        background: white;
                        padding: 30px;
                        border-radius: 15px;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                    }
                    .header {
                        text-align: center;
                        margin-bottom: 30px;
                    }
                    .header h1 {
                        color: #2c3e50;
                        margin-bottom: 10px;
                        font-size: 2.5em;
                    }
                    .status { 
                        padding: 15px; 
                        border-radius: 10px; 
                        margin: 20px 0; 
                        font-weight: bold;
                        text-align: center;
                        font-size: 1.1em;
                    }
                    .connected { 
                        background: #d4edda; 
                        color: #155724; 
                        border: 2px solid #c3e6cb;
                    }
                    .disconnected { 
                        background: #f8d7da; 
                        color: #721c24; 
                        border: 2px solid #f5c6cb;
                    }
                    .endpoint-group { 
                        margin: 25px 0; 
                        padding: 20px;
                        border: 1px solid #e9ecef;
                        border-radius: 10px;
                        background: #f8f9fa;
                    }
                    .endpoint-group h4 { 
                        color: #495057; 
                        border-bottom: 2px solid #dee2e6; 
                        padding-bottom: 10px;
                        margin-top: 0;
                    }
                    .endpoint-list {
                        list-style: none;
                        padding: 0;
                    }
                    .endpoint-list li {
                        padding: 8px 0;
                        border-bottom: 1px solid #e9ecef;
                    }
                    .endpoint-list li:last-child {
                        border-bottom: none;
                    }
                    a { 
                        color: #007bff; 
                        text-decoration: none; 
                        font-weight: 500;
                        transition: color 0.3s ease;
                    }
                    a:hover { 
                        color: #0056b3; 
                        text-decoration: underline;
                    }
                    .method {
                        display: inline-block;
                        padding: 3px 8px;
                        border-radius: 4px;
                        font-size: 0.8em;
                        font-weight: bold;
                        margin-right: 8px;
                    }
                    .get { background: #d4edda; color: #155724; }
                    .post { background: #d1ecf1; color: #0c5460; }
                    .put { background: #fff3cd; color: #856404; }
                    .delete { background: #f8d7da; color: #721c24; }
                    .server-info {
                        background: #e9ecef;
                        padding: 15px;
                        border-radius: 8px;
                        margin-top: 20px;
                    }
                    .new-feature {
                        background: #e7f3ff;
                        border-left: 4px solid #007bff;
                        padding: 10px 15px;
                        margin: 10px 0;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🚀 System Management API</h1>
                        <p>Complete REST API for managing system configuration tables</p>
                    </div>
                    
                    <div class="status ${isConnected ? 'connected' : 'disconnected'}">
                        📊 Database Status: ${isConnected ? '✅ Connected' : '❌ Disconnected'}
                    </div>

                    <div class="new-feature">
                        <strong>🆕 New Feature:</strong> Bulk Import Components from Excel - 
                        <a href="/components/excel-upload" target="_blank">Try it now</a>
                    </div>
                    
                    <h3>📋 Available Endpoints:</h3>
                    
                    <div class="endpoint-group">
                        <h4>🆕 Bulk Import</h4>
                        <ul class="endpoint-list">
                            <li><span class="method post">POST</span> <a href="/api/components/bulk-import" target="_blank">/api/components/bulk-import</a> - Bulk import components from Excel</li>
                        </ul>
                    </div>

                    <div class="endpoint-group">
                        <h4>🔧 System Management</h4>
                        <ul class="endpoint-list">
                            <li><span class="method get">GET</span> <a href="/api/systems" target="_blank">/api/systems</a> - Get all systems</li>
                            <li><span class="method get">GET</span> /api/systems/:id - Get system by ID</li>
                            <li><span class="method post">POST</span> /api/systems - Create new system</li>
                            <li><span class="method put">PUT</span> /api/systems/:id - Update system</li>
                            <li><span class="method delete">DELETE</span> /api/systems/:id - Delete system</li>
                        </ul>
                    </div>

                    <div class="endpoint-group">
                        <h4>🔧 SubSystem Management</h4>
                        <ul class="endpoint-list">
                            <li><span class="method get">GET</span> <a href="/api/subsystems" target="_blank">/api/subsystems</a> - Get all subsystems</li>
                            <li><span class="method get">GET</span> /api/subsystems/:id - Get subsystem by ID</li>
                            <li><span class="method post">POST</span> /api/subsystems - Create new subsystem</li>
                            <li><span class="method put">PUT</span> /api/subsystems/:id - Update subsystem</li>
                            <li><span class="method delete">DELETE</span> /api/subsystems/:id - Delete subsystem</li>
                        </ul>
                    </div>

                    <div class="endpoint-group">
                        <h4>🔧 Component Management</h4>
                        <ul class="endpoint-list">
                            <li><span class="method get">GET</span> <a href="/api/components" target="_blank">/api/components</a> - Get all components</li>
                            <li><span class="method get">GET</span> /api/components/:id - Get component by ID</li>
                            <li><span class="method post">POST</span> /api/components - Create new component</li>
                            <li><span class="method put">PUT</span> /api/components/:id - Update component</li>
                            <li><span class="method delete">DELETE</span> /api/components/:id - Delete component</li>
                        </ul>
                    </div>

                    <div class="endpoint-group">
                        <h4>🔧 Lookup Data</h4>
                        <ul class="endpoint-list">
                            <li><span class="method get">GET</span> <a href="/api/component-types" target="_blank">/api/component-types</a> - Get component types</li>
                            <li><span class="method get">GET</span> <a href="/api/component-name-types" target="_blank">/api/component-name-types</a> - Get component name types</li>
                            <li><span class="method get">GET</span> <a href="/api/parent-components" target="_blank">/api/parent-components</a> - Get parent components</li>
                        </ul>
                    </div>

                    <div class="endpoint-group">
                        <h4>🔧 Field Management</h4>
                        <ul class="endpoint-list">
                            <li><span class="method get">GET</span> <a href="/api/fields" target="_blank">/api/fields</a> - Get all fields</li>
                            <li><span class="method get">GET</span> /api/fields/:id - Get field by ID</li>
                            <li><span class="method post">POST</span> /api/fields - Create new field</li>
                            <li><span class="method put">PUT</span> /api/fields/:id - Update field</li>
                            <li><span class="method delete">DELETE</span> /api/fields/:id - Delete field</li>
                        </ul>
                    </div>

                    <div class="endpoint-group">
                        <h4>🔧 Component Field Management</h4>
                        <ul class="endpoint-list">
                            <li><span class="method get">GET</span> <a href="/api/component-fields" target="_blank">/api/component-fields</a> - Get all component fields</li>
                            <li><span class="method get">GET</span> /api/component-fields/:id - Get component field by ID</li>
                            <li><span class="method post">POST</span> /api/component-fields - Create new component field</li>
                            <li><span class="method put">PUT</span> /api/component-fields/:id - Update component field</li>
                            <li><span class="method delete">DELETE</span> /api/component-fields/:id - Delete component field</li>
                        </ul>
                    </div>

                    <div class="endpoint-group">
                        <h4>🔧 Base Definition Management</h4>
                        <ul class="endpoint-list">
                            <li><span class="method get">GET</span> <a href="/api/base-definitions" target="_blank">/api/base-definitions</a> - Get all base definitions</li>
                            <li><span class="method get">GET</span> /api/base-definitions/:id - Get base definition by ID</li>
                            <li><span class="method post">POST</span> /api/base-definitions - Create new base definition</li>
                            <li><span class="method put">PUT</span> /api/base-definitions/:id - Update base definition</li>
                            <li><span class="method delete">DELETE</span> /api/base-definitions/:id - Delete base definition</li>
                        </ul>
                    </div>

                    <div class="endpoint-group">
                        <h4>🔧 Fixed Value Management</h4>
                        <ul class="endpoint-list">
                            <li><span class="method get">GET</span> <a href="/api/fixed-values" target="_blank">/api/fixed-values</a> - Get all fixed values</li>
                            <li><span class="method get">GET</span> /api/fixed-values/:id - Get fixed value by ID</li>
                            <li><span class="method post">POST</span> /api/fixed-values - Create new fixed value</li>
                            <li><span class="method put">PUT</span> /api/fixed-values/:id - Update fixed value</li>
                            <li><span class="method delete">DELETE</span> /api/fixed-values/:id - Delete fixed value</li>
                        </ul>
                    </div>

                    <div class="endpoint-group">
                        <h4>🔧 SP Name Management</h4>
                        <ul class="endpoint-list">
                            <li><span class="method get">GET</span> <a href="/api/spnames" target="_blank">/api/spnames</a> - Get all SP names</li>
                            <li><span class="method get">GET</span> /api/spnames/:id - Get SP name by ID</li>
                            <li><span class="method post">POST</span> /api/spnames - Create new SP name</li>
                            <li><span class="method put">PUT</span> /api/spnames/:id - Update SP name</li>
                            <li><span class="method delete">DELETE</span> /api/spnames/:id - Delete SP name</li>
                        </ul>
                    </div>

                    <div class="endpoint-group">
                        <h4>🔍 Utility Endpoints</h4>
                        <ul class="endpoint-list">
                            <li><span class="method get">GET</span> <a href="/api/checkConnection" target="_blank">/api/checkConnection</a> - Detailed database connection info</li>
                            <li><span class="method get">GET</span> <a href="/api/health" target="_blank">/api/health</a> - Service health check</li>
                            <li><span class="method get">GET</span> <a href="/api/serverInfo" target="_blank">/api/serverInfo</a> - Server information</li>
                        </ul>
                    </div>

                    <div class="server-info">
                        <p><strong>🕒 Server Time:</strong> ${new Date().toString()}</p>
                        <p><strong>🌐 API Base URL:</strong> http://localhost:8090/api</p>
                        <p><strong>📚 Total Endpoints:</strong> 50+ REST endpoints available</p>
                        <p><strong>🆕 New Features:</strong> Bulk import from Excel supported</p>
                    </div>
                </div>
            </body>
        </html>
    `);
});

// هندل کردن خطای 404
router.use('*', (request, response) => {
    console.log(`🔴 404 - Endpoint not found: ${request.originalUrl}`);
    response.status(404).json({
        error: 'Endpoint not found',
        message: `The requested endpoint ${request.originalUrl} does not exist`,
        availableEndpoints: [
            'POST /api/components/bulk-import',
            'GET /api/checkConnection',
            'GET /api/health', 
            'GET /api/serverInfo',
            'GET /api/systems',
            'GET /api/subsystems',
            'GET /api/components',
            'GET /api/fields',
            'GET /api/component-fields',
            'GET /api/base-definitions',
            'GET /api/fixed-values',
            'GET /api/spnames'
        ]
    });
});

// هندل کردن خطاهای سرور
app.use((error, request, response, next) => {
    console.log('🔴 Server Error:', error);
    response.status(500).json({
        error: 'Internal Server Error',
        message: 'Something went wrong on the server',
        timestamp: new Date().toISOString()
    });
});

// شروع مانیتورینگ اتصال هنگام راه‌اندازی سرور
async function initializeServer() {
    try {
        console.log('🚀 Starting System Management API Server...');
        console.log('🔍 Initializing database connection...');
        
        // چک کردن اتصال اولیه
        const connectionStatus = await Db.checkConnectionWithDetails();
        
        if (connectionStatus.connected) {
            console.log('✅ Database connection established successfully');
            console.log('📅 Server Time:', connectionStatus.serverTime);
        } else {
            console.log('⚠️ Warning: Database connection failed on startup');
        }
        
        // شروع مانیتورینگ دوره‌ای
        // Db.startConnectionMonitor(60000); // هر 1 دقیقه چک کند
        
    } catch (error) {
        console.log('❌ Server initialization error:', error);
    }
}

var port = process.env.PORT || 8090;
app.listen(port, () => {
    console.log('🎉 System Management API is running at http://localhost:' + port);
    console.log('📊 Check http://localhost:' + port + '/api for API status');
    console.log('📝 All requests will be logged with detailed information');
    console.log('🆕 Bulk import feature is available at POST /api/components/bulk-import');
    
    // راه‌اندازی سرور
    initializeServer();
});