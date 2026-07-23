function Family() {

  const members = [
    {
      name: "Amina Fathima",
      relation: "Mother (Family Head)",
      age: 58,
      gender: "Female"
    },
    {
      name: "Abdul Rahman",
      relation: "Father",
      age: 62,
      gender: "Male"
    },
    {
      name: "Mahin Aboobaker",
      relation: "Son",
      age: 20,
      gender: "Male"
    },
    {
      name: "Sara",
      relation: "Daughter",
      age: 15,
      gender: "Female"
    }
  ];


  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold text-green-800">
        Family Members
      </h1>

      <div className="grid md:grid-cols-2 gap-5 mt-6">

        {members.map((member,index)=>(
          <div 
          key={index}
          className="bg-white shadow-lg rounded-xl p-5 border">

            <h2 className="text-xl font-bold">
              {member.name}
            </h2>

            <p>Relation: {member.relation}</p>
            <p>Age: {member.age}</p>
            <p>Gender: {member.gender}</p>


            {member.relation.includes("Head") &&
            <span className="bg-green-600 text-white px-3 py-1 rounded-full">
              Head of Family
            </span>}

          </div>
        ))}

      </div>

    </div>
  )
}

export default Family;