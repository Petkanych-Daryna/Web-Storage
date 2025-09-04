
const LS_KEY = 'contacts';

let contacts = JSON.parse(localStorage.getItem(LS_KEY) || '[]');
let editIndex = null;

function saveToStorage() {
  localStorage.setItem(LS_KEY, JSON.stringify(contacts));
}

function renderContacts() {
  const list = document.getElementById('contactsList');
  if (!list) return;
  list.innerHTML = '';

  contacts.forEach((contact, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${contact.firstName}</td>
      <td>${contact.lastName}</td>
      <td>${contact.phone}</td>
      <td>${contact.email}</td>
      <td>
        <button onclick="editContact(${index})">Редагувати</button>
        <button onclick="deleteContact(${index})">Видалити</button>
      </td>
    `;
    list.appendChild(row);
  });
}

function clearForm() {
  document.getElementById('firstName').value = '';
  document.getElementById('lastName').value = '';
  document.getElementById('phone').value = '';
  document.getElementById('email').value = '';
  editIndex = null;
  document.getElementById('saveBtn').style.display = 'none';
}

function addContact() {
  const contact = {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim()
  };

  if (!contact.firstName || !contact.lastName || !contact.phone || !contact.email) {
    alert('Заповніть усі поля!');
    return;
  }

  contacts.push(contact);
  saveToStorage();
  renderContacts();
  clearForm();
}

function editContact(index) {
  const contact = contacts[index];
  document.getElementById('firstName').value = contact.firstName;
  document.getElementById('lastName').value = contact.lastName;
  document.getElementById('phone').value = contact.phone;
  document.getElementById('email').value = contact.email;
  editIndex = index;
  document.getElementById('saveBtn').style.display = 'inline';
}

function updateContact() {
  if (editIndex === null) return;

  contacts[editIndex] = {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim()
  };

  saveToStorage();
  renderContacts();
  clearForm();
}

function deleteContact(index) {
  if (confirm('Ви дійсно хочете видалити цей контакт?')) {
    contacts.splice(index, 1);
    saveToStorage();
    renderContacts();
  }
}


document.addEventListener('DOMContentLoaded', renderContacts);

window.addContact = addContact;
window.editContact = editContact;
window.updateContact = updateContact;
window.deleteContact = deleteContact;
