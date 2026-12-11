import fs from "node:fs";
import v8 from "v8"

class MyDB {
  constructor(fileName) {
    this.fileName = fileName; // file path used for saving
    this.data = [];         // array imported from JSON
  }

  save() {
    const buf = v8.serialize(this.data);      
    const numbers = [...buf];                
    fs.writeFileSync(this.fileName, JSON.stringify(numbers));
  }

  read_DB(){
    const text = fs.readFileSync(this.fileName, 'utf8');
    if (text.length === 0) {
      console.log(`Database file "${this.fileName}" is empty. Starting with empty data.`);
      this.data = [];
      return;
    }
    const numbers = JSON.parse(text);        
    const buf = Buffer.from(numbers);        
    this.data = v8.deserialize(buf);  
  }

  // random number id that doesn't already exist
  generateId() {
    let id;
    do {
      id = Math.floor(Math.random() * 1000000);
    } while (this.data.some((item) => item.id === id));
    return id;
  }

  // CREATE
  create(data) {
    const record = { id: this.generateId(), ...data };
    this.data.push(record);
    this.save();
    return record;
  }

  // READ by id
  findById(id) {
    return this.data.find((item) => item.id === id) || null;
  }

  // UPDATE
  update(id, data) {
    const record = this.findById(id);
    if (!record) return null;
    Object.assign(record, data, { id }); // id can't change
    this.save();
    return record;
  }

  // DELETE
  delete(id) {
    const index = this.data.findIndex((item) => item.id === id);
    if (index === -1) return false;
    this.data.splice(index, 1);
    this.save();
    return true;
  }
}

const db = new MyDB("./data/users.js");
// db.read_DB()

// ---- test ----
const user = db.create({ name: "Amit", city: "Surat" });
console.log("Created:", user);
// console.log("Found:", db.findById(user.id));
// console.log("Updated:", db.update(user.id, { city: "Ahmedabad" }));
// console.log("Deleted:", db.delete(user.id));
// console.log("After delete:", db.findById(user.id));