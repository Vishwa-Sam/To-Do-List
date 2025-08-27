            // Get the input element where user types the task
            var input = document.getElementById("add");


            // Get the container (usually a <ul> or <ol>) where the task list items will be added
            var list = document.getElementById("list-conatiner");

            // Function to add a new task item
            function add() {
                //Creates a new <li> element 
                var newElement = document.createElement("li");


                // Also, add a Delete button next to it
                // The delete button has an onclick event that calls deleteline()
                newElement.innerHTML = input.value 

                 // Create a separate delete button
                var deleteBtn = document.createElement("button");
                deleteBtn.textContent = "Delete";
                deleteBtn.className = "delete";

                // Attach the delete function using addEventListener
                deleteBtn.addEventListener("click", () => {
                    newElement.remove();
                });

                // Append button to list item
                newElement.appendChild(deleteBtn);

                // Append list item to the container
                list.appendChild(newElement);
            }


             // Also, add a Delete button next to it
                // The delete button has an onclick event that calls deleteline()

                //newelement.innerHTML = input.value + "<button onclick='deleteline(event)' class='delete'>Delete</button>"


                //Append the new <li> to the list container so it appears on the page

                //list.append(newelement)
            

            // Function to delete a task (list item)

            //function deleteline(event)
            //{
                //event.target.parentElement.remove()

                // event.target.parentElement is the <li> that contains the button and the task text
                // We remove that <li> from the list


                //var removeitem = event.target.closest("li")
                //removeitem.remove()
            //}                       


