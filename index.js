async function malumotObke() {
  try {
    const users = await fetch('https://api.escuelajs.co/api/v1/products')
    const data = await users.json()

    const title = data.map(data => data.title);

    console.log(title);

  } catch (error) {
    alert (error.message)
  }
}

malumotObke()

async function nameObke() {
  try {
    const users = await fetch('https://api.escuelajs.co/api/v1/users')
    const data = await users.json()

    const user = data.map(data => data.name);

    console.log(user);

  } catch (error) {
    alert (error.message)
  }
}

nameObke()




async function getName() {
  try {
    const name = await fetch('https://api.escuelajs.co/api/v1/categories')
    const data = await name.json()
    const ism = data.map(data => data.name)

    console.log(ism);
    
  } catch (error) {
    alert (error.message)
  }
}

getName()