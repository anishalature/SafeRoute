import { useState } from "react";

function EmergencyContacts() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const addContact = (e) => {
    e.preventDefault();

    if (!name || !phone) return;

    setContacts([...contacts, { name, phone }]);
    setName("");
    setPhone("");
  };

  return (
    <div className="dashboard-page">
      <h1>📞 Emergency Contacts</h1>

      <p>Add people you can contact during an emergency.</p>

      <form onSubmit={addContact}>
        <input
          type="text"
          placeholder="Contact name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <button type="submit">Add Contact</button>
      </form>

      <div>
        {contacts.map((contact, index) => (
          <div key={index}>
            <h3>{contact.name}</h3>
            <p>📱 {contact.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmergencyContacts;