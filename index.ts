type Pizza = {
    id: number,
    name: string,
    price: number
}

type Order = {
    id: number,
    pizza: Pizza,
    status: "ordered" | "completed"
}
let nextPizzaId = 1;


const menu: Pizza[] = [
    { id: nextPizzaId++, name: "Margherita", price: 8 },
    { id: nextPizzaId++, name: "Pepperoni", price: 10 },
    { id: nextPizzaId++, name: "Veggie", price: 9 },
    { id: nextPizzaId++, name: "Cheese", price: 9 },
]

 

let cashInRegister = 100
const orderHistory: Order[] = []

function addNewPizza(pizzaObj: Omit<Pizza,"id">): Pizza {
    const pizza: Pizza = {
        id: nextPizzaId++, 
        ...pizzaObj
    }
    menu.push(pizza)
    return pizza    
}

function placeOrder(pizzaName: string): Order | undefined {
    const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName)
    if (!selectedPizza) {
        console.error(`${pizzaName} does not exist in the menu`)
        return
    }

    cashInRegister += selectedPizza.price
    const newOrder: Order = { id: nextOrderId++, pizza: selectedPizza, status: "ordered" }
    orderHistory.push(newOrder)
    return newOrder
}



let nextOrderId = 1

function completeOrder(orderId: number) : Order | undefined {
    const correctOrder = orderHistory.find(orderObj => orderObj.id === orderId)
    if (!correctOrder) {
        console.error(`${orderId} does not exist`)
        return
    }

    correctOrder.status = "completed"
    return correctOrder
}

export function getPizzaDetail(identifier: string | number): Pizza | undefined  {
    if (typeof identifier === 'string' || typeof identifier === 'number' ) {
        return menu.find((pizzaObj => pizzaObj.id === identifier || pizzaObj.name === identifier))
    } else {
        throw new TypeError("Paramater 'identifier' but be either a string or number")
    }
}

addNewPizza({name: "Chicken Bacon Ranch", price: 12 })
addNewPizza({name: "BBQ Chicken", price: 12 })
addNewPizza({name: "Garlic Chicken", price: 10 })


placeOrder("Chicken Bacon Ranch")
placeOrder("BBQ Chicken")
placeOrder("Garlic Chicken")

completeOrder(1)
console.log(orderHistory)
console.log(menu)
console.log(cashInRegister)


