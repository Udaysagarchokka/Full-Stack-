const collegeFriends = ['Vybhav', 'Mallu', 'Bahallari', 'likitesh bhai'];
const workFriends = ['K.V.Vybhav', 'R.Navaneeth', 'S.Bhalari Bro', 'P.Likitish'];

const partyList = ['Uday', ...collegeFriends, ...workFriends];

function welcome(host, ...guests) {
  document.getElementById('welcome-msg').textContent =
    'Welcome to the party hosted by ' + host + '!';

  document.getElementById('list-msg').textContent =
    'Guest List: ' + guests.join(', ');
}


welcome(partyList[0], ...partyList.slice(1));
