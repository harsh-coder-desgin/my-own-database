import fs from "node:fs";
import users from "./data/users.json" with { type: "json" };

class MyDB {
  constructor(fileName, data) {
    this.fileName = fileName; // file path used for saving
    this.data = data;         // array imported from JSON
  }

  // import is read-only, so we write to the file ourselves
  save() {
    fs.writeFileSync(this.fileName, JSON.stringify(this.data, null, 2));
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

const db = new MyDB("./data/users.json", users);

// ---- test ----
const user = db.create({ name: "Amit", city: "Surat" });
console.log("Created:", user);
console.log("Found:", db.findById(user.id));
console.log("Updated:", db.update(user.id, { city: "Ahmedabad" }));
// console.log("Deleted:", db.delete(user.id));
// console.log("After delete:", db.findById(user.id));

export default db;