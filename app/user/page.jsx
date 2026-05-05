

const User = async () => {
    const res = await fetch('http://localhost:8000/user')
    const data = await res.json()
  return (
    <div className='w-7xl mx-auto'>
      <h1>User</h1>
      <h2>{data.length}</h2>
      <div className="grid grid-cols-4 gap-4">

      
      {data.map((user) => (
        <div key={user.id} className=" border rounded-xl bg-amber-200">
          <p className="text-2xl font-bold p-3">{user.name}</p>
          <p className="text-sm p-2">{user.email}</p>
        </div>
      ))}
      </div>
    </div>
  )
}

export default User