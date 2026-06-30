output = document.getElementById('all-events')
function getEvents(){
    fetch('http://127.0.0.1:5000/events')
    .then(response => {
        if(!response.ok){
            throw new Error(response.status)
        }
        return response.json()
    })
    .then(events => 
         {
            console.log(events)
            for (const event of events){
                output.innerHTML += `<li>${event.title} 
                                    <button onclick="getEvent(${event.id})">View details</button>
                                    <button onclick="updateEvent(${event.id})">Update Event</button>
                                    <button onclick="cancelEvent(${event.id})">Cancel Event</button>
                                    </li>`
            }
            output.innerHTML += `<p>Add new event:</p>
              <input id="event-title" type=text placeholder="Enter the new title...">
              <button id="add" onclick="addEvent()">add</button>`
        })
    .catch( error => {
        console.error(error)
    })
}

function getEvent(event_id){
    fetch(`http://127.0.0.1:5000/events/${event_id}`)
    .then(response => {
        if(!response.ok){
            throw new Error(response.status)
        }
        return response.json()
    })
    .then(event => { console.log(event)
                    output.innerHTML = `<p>id: ${event.id}</p>
                                        <p>title: ${event.title}</p> `
                    })
    .catch( error => {
        output.innerHTML = `<p>An error occured and the event details could not be obtained!</p>`
        console.error(error)
    })
}

function addEvent(){
    titleInput = document.getElementById('event-title')
    titleValue = titleInput.value
    fetch(`http://127.0.0.1:5000/events`,{
        method: 'POST',
        headers: {
            'Content-Type':'application/json'
        },
        body: JSON.stringify({'title':titleValue})
    })
    
    .then(response => {
        if(!response.ok){
            throw new Error(response.status)
        }
        return response.json()
    })
    .then(event => {
     console.log(event)
     alert("Event added successfully!")
    })
    .catch(error => console.error(error))

}

function updateEvent(event_id){
    output.innerHTML = `<p>Enter the new title:</p>
              <input id="new-title" type=text placeholder="Enter the new title...">
              <button id="update">update</button>`
    updateBtn = document.getElementById("update")
    updateBtn.addEventListener('click',()=> {
        titleInput = document.getElementById("new-title")
        newTitle = titleInput.value
    fetch(`http://127.0.0.1:5000/events/${event_id}`,{
        method: 'PATCH',
        headers: {
            'Content-Type':'application/json'
        },
        body: JSON.stringify({'title':newTitle})
    })
    
    .then(response => {
        if(!response.ok){
            throw new Error(response.status)
        }
        return response.json()
    })
    .then(event => {
     console.log(event)
     alert("Event updated successfully!")
    })
    })
}

function cancelEvent(event_id){
    fetch(`http://127.0.0.1:5000/events/${event_id}`,{
        method: 'DELETE',
    })
    
    .then(response => {
        if(!response.ok){
            throw new Error(response.status)
        }
        return response.json()
    })
    .then(event => {
     console.log(event)
     alert("Event canceled!")
    })
}

getEvents()