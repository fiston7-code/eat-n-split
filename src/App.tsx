
import { useState } from 'react';
import './index.css'


const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

export default function App() {
  const [showFormAddFriend, setShowFormAddFriend] = useState(false);
  const [friends, setFriends] = useState(initialFriends);
  const [selectedFriend, setSelectedFriend] = useState<typeof initialFriends[0] | null>(null);



  function addNewFriend(friend: typeof initialFriends[0]) {
    setFriends(friends => [...friends, friend]);
    setShowFormAddFriend(false);
  }

  function handleToggleForm() {
  setShowFormAddFriend(show => !show);
}

function handleSelection(friend: typeof initialFriends[0]) {
  setSelectedFriend(current => (current?.id === friend.id ? null : friend));
  showFormAddFriend && setShowFormAddFriend(false);
 }

 function handleSplitBill(value: number) {
  console.log(value);
  setFriends(friends =>
    friends.map(friend =>
      friend.id === selectedFriend?.id
        ? { ...friend, balance: friend.balance + value }
        : friend
    )
  );
  setSelectedFriend(null);
 }


  return (
    <div className="app">
      <div className='sidebar'>
          <FriendList friends={friends}  onSelection={handleSelection} selectedFriend={selectedFriend} />
          { showFormAddFriend && <FormAddFriend onAddFriend={addNewFriend} /> }
         
          <Button onClick={handleToggleForm}>
            { showFormAddFriend ? 'Close' : 'Add Friend' }
          </Button>
      </div>
       {selectedFriend && <FormSplitBill friend={selectedFriend} selectedFriend={selectedFriend} onSplitBill={handleSplitBill} />}
    
    </div>
  )
}

function FriendList( { friends, onSelection, selectedFriend }: { friends: typeof initialFriends, onSelection: (friend: typeof initialFriends[0]) => void, selectedFriend: typeof initialFriends[0] | null }) {
  return (
    <div>
      <h2>Friend List</h2>
      <ul>
        {friends.map(friend => (
          <Friend key={friend.id} friend={friend} onSelection={onSelection} selectedFriend={selectedFriend} />
         
        ))}
      </ul>
    </div>
  );
}

function Friend({ friend, onSelection, selectedFriend}: { friend: typeof initialFriends[0], onSelection: (friend: typeof initialFriends[0]) => void, selectedFriend: typeof initialFriends[0] | null }) {
  const isSelected = selectedFriend?.id === friend.id;
  return (
    <li className={isSelected ? 'selected' : ''}>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>
      {friend.balance < 0 && (<p className='red'>You owe {friend.name} ${Math.abs(friend.balance)}</p>)}
      {friend.balance > 0 && (<p className='green'>{friend.name} owes you ${friend.balance}</p>)}
      {friend.balance === 0 && (<p>You and {friend.name} are even</p>)} 
      <button className='button' onClick={()=> onSelection(friend)} 
        >{isSelected ? "close" : "Select"}</button>
    </li>
  );
}


function Button({ children, onClick }: { children: React.ReactNode, onClick?: () => void }) {
  return (
    <button className='button' onClick={onClick}>{children}</button>
  );
}

function FormAddFriend({ onAddFriend }: { onAddFriend: (friend: typeof initialFriends[0]) => void }) {
  const [name, setName] = useState('');
  const [image, setImage] = useState('https://i.pravatar.cc/48?u=499476');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !image) return;

    const id = crypto.randomUUID();
    const  newFriend: { id: string; name: string; image: string; balance: number } = {
      id,
      name,
      image: `${image}?=${id}`,
      balance: 0,
    };

    console.log(newFriend);
    setName('');
    setImage('https://i.pravatar.cc/48?u=499476');

    onAddFriend(newFriend);
  }

  return (
    <form className='form-add-friend' onSubmit={handleSubmit} >
      <label>👫 Friend Name</label>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      <label>🌄 Image URL</label>
      <input type="text" value={image} onChange={(e) => setImage(e.target.value)} />
      <Button>Add</Button>
    </form>
  );

}



function FormSplitBill({ selectedFriend , onSplitBill }: { selectedFriend: typeof initialFriends[0], onSplitBill: (value: number) => void }) {
  const [bill, setBill] = useState('');
  const [paidByUser, setPaidByUser] = useState('');
  const paidByFriend = bill ? Number(bill) - Number(paidByUser) : '';
  const [whoIsPaying, setWhoIsPaying] = useState('user');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!bill || !paidByUser) return;

    const billValue = whoIsPaying === 'user' ? Number(paidByFriend) : -Number(paidByUser);

    onSplitBill(billValue);

    setBill('');
    setPaidByUser('');
    setWhoIsPaying('user');
  }

  return (
        <form className='form-split-bill' onSubmit={handleSubmit}>
      <h2>Split a bill with {selectedFriend.name}</h2>
      <label>💰 Bill Value</label>
      <input type="text" value={bill} onChange={e => setBill(Number(e.target.value))} />
      <label>🧍 Your Expense</label>
      <input type="text"   value={paidByUser} onChange={e => setPaidByUser(Number(e.target.value) > bill ? paidByUser : Number(e.target.value))} />
      <label>🧑‍🤝‍🧑 {selectedFriend.name}'s Expense</label>
      <input type="text" disabled value={paidByFriend}/>
      <label>💵 Who is paying the bill?</label>
      <select  value={whoIsPaying} onChange={e => setWhoIsPaying(e.target.value)} >
        <option value="user">You</option>
        <option value="friend">{selectedFriend.name}</option>
      </select>
      <Button>Split bill</Button>
    </form>
  );
}