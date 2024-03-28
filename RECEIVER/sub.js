const mqtt = require('mqtt');
const express = require('express');
const app = express();
const mongoose = require('mongoose');

require('./db.mongoose');


var client = mqtt.connect('mqtt://broker.hivemq.com');
const Schema = mongoose.Schema
var mqttschema = new Schema({
    Time: String,
    topic: String,
    Data: {
        type: Array,
        default: []
}
}, {strict: false, versionKey: false})
var mqttmodel = mongoose.model('MqttData', mqttschema, "MqttData")

const topic = ["ctcu-fec8-9e65-f905-ecb0/Registers"]

    client.on("connect", function (){
    
        client.subscribe(topic);
        

        console.log("Client subscribed successfully")
    });

    let preValue = null
    
    client.on("message", function (topic, message, packet){
        

            var payload = JSON.parse(packet.payload)

            console.log(payload)

            const curValue = payload.Time

            // console.log(curValue.substring(14, 16))
           
            if (preValue !== null) {
                if (topic == packet.topic && curValue.substring(14, 16) !== preValue.substring(14, 16)) {
                    // const mqttDetails = new mqttmodel({topic: topic, ...payload});
                    // mqttDetails.save()
                    console.log(payload);
                }
              }

              preValue = curValue;

       
        // const mqttDetails = new mqttmodel({topic: topic, ...payload});
        // mqttDetails.save()
            
            // console.log(payload.Time);
        
    });   
