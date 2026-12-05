const myInfo = new URLSearchParams(window.location.search);
console.log(myInfo);

console.log(myInfo.get('firstname'));
console.log(myInfo.get('lastname'));
console.log(myInfo.get('email'));
console.log(myInfo.get('phone'));
console.log(myInfo.get('address'));
console.log(myInfo.get('membership'));

document.querySelector('#results').innerHTML = `<p>Full Name: ${myInfo.get('firstname')} ${myInfo.get('lastname')}</p>
<p>Email: ${myInfo.get('email')}</p>
<p>Mobile Phone: ${myInfo.get('phone')}</p>
<p>Address: ${myInfo.get('address')}</p>
<p>Membership: ${myInfo.get('membership')}</p>`


if (myInfo.has('firstname')) {
    localStorage.setItem('firstname', myInfo.get('firstname'));
    localStorage.setItem('lastname', myInfo.get('lastname'));
    localStorage.setItem('email', myInfo.get('email'));
    localStorage.setItem('phone', myInfo.get('phone'));
    localStorage.setItem('address', myInfo.get('address'));
    localStorage.setItem('membership', myInfo.get('membership'));
}

const firstname = localStorage.getItem('firstname');
const lastname = localStorage.getItem('lastname');
const email = localStorage.getItem('email');
const phone = localStorage.getItem('phone');
const address = localStorage.getItem('address');
const membership = localStorage.getItem('membership');

if (firstname) {
    document.querySelector('#results').innerHTML = ` <p>Full Name: ${firstname} ${lastname}</p>
        <p>Email: ${email}</p>
        <p>Mobile Phone: ${phone}</p>
        <p>Address: ${address}</p>
        <p>Membership: ${membership}</p>`;
}