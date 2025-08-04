const phoneBooks = [];

const addPhone = () => {
    const contact = {   
    }
    contact.name = prompt("Nhập tên : ");
    contact.phone = prompt("Nhập sđt : ");
    contact.email = prompt("Nhập email : ");
    phoneBooks.push(contact);
}

const displayContact = (phoneBooks) => {
    phoneBooks.forEach(element => {
        console.log(`Tên : ${element.name} , Phone : ${element.phone} , Email : ${element.email} `);
    });
}

addPhone();
displayContact(phoneBooks);