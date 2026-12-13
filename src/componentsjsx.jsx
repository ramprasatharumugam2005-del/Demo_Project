function Childcomp({name,role,salary}) {
  return (
    <div>
      <p>{name}</p>
      <p>{role}</p>
      <p>{salary}</p>
    </div>
  )
}


export default function Parent() {
  return (
    <div>
      <Childcomp
      name="RAM"
      role="Developer"
      salary="20000"
      />
      <Childcomp
      name="Priya"
      role="devops"
      salary="20000"
      />
      
    </div>
  )
}