import { useState } from "react";

const jhonAddress = {
  street: "ABC street",
  location: "Vandigate",
  city: "Chidambaram",
  pincode: 608001,
};

const userPartialInfo = {
  name: "Jhon Doe",
  age: 18,
  isEligibleToVote: true,
  phone: {
    primary: 9865321047,
    alternateContacts: [9865326598, 9865321478, 32659874110],
  },
  address: jhonAddress,
};
const userAgeAndGenderInfo = {
  age: 25,
  gender: "Male",
};
const userFullInfo = {
  age: 25,
  gender: "Male",
  name: "Jhon Doe",
  isEligibleToVote: true,
  phone: {
    primary: 9865321047,
    alternateContacts: [9865326598, 9865321478, 32659874110],
  },
  address: {
    fullName:{
      firstName:"Jhon",  
      middleName:"Jhon",  
      lastName:"Jhon",  
    },
    street: "ABC street",
    location: "Vandigate",
    city: "Chidambaram",
    pincode: 608001,
  },
};

export default function App() {
  const [userInfo, setUserInfo] = useState(userFullInfo);
  console.log(userInfo);
  return (
    <div>
      <div>Name : {userInfo.name}</div>
      <div>Age : {userInfo.age}</div>
      <div>Primary Phone Number : {userInfo.phone.primary}</div>
      <div>
        Alternate Phone Number :{" "}
        {userInfo.phone.alternateContacts.map((ph) => ph + ",")}
      </div>
      <div>Gender : {userInfo.gender}</div>
      <div>address</div>
      <div>Street : {userInfo.address.street}</div>
      <div>city : {userInfo.address.city}</div>
      <div>Pincode : {userInfo.address.pincode}</div>

      <button
        onClick={() => {
          const modifiedUserinfo = {
            ...userInfo,
            address: { ...userInfo.address, street: "new town" },
          };
          setUserInfo(modifiedUserinfo);
        }}
        className="bg-yellow-600 p-4 cursor-pointer"
      >
        change street
      </button>
    </div>
  );
}
