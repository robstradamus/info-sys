#!/usr/bin/env node

const os = require('os');

const converToGB = (bytes) => (bytes / 1024  / 1024 / 1024).toFixed(2); // Convertir bytes a GB

console.log(`
******** INFORMACION DEL SISTEMA ********

=> Hostname: ${os.hostname()}
=> Sistema Operativo: ${os.type()} ${os.release()}
=> Arquitectura: ${os.arch()}
=> Memoria RAM (Total): ${converToGB(os.totalmem())} GB
=> Memoria RAM (Libre): ${converToGB(os.freemem())} GB
=> CPUs: ${os.cpus().length} (${os.cpus()[0].model})
=> Usuario Actual: ${os.userInfo().username}

*****************************************
=> RobySoft © - 2025 `);