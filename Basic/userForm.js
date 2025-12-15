function userForm(req,resp){
 resp.write(`
     <form action="/submit" method="post">
    <!-- Email -->
    <label for="name">Name:</label>
    <input type="name" id="name" name="name" required>
    <br><br>

    <!-- Password -->
    <label for="Email">Email:</label>
    <input type="email" id="email" name="email" required minlength="6">
    <br><br>

    <!-- Submit button -->
    <button type="submit">Submit</button>
  </form>
     `)
}
module.exports=userForm;