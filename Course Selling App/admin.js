function adminHandler(app, auth){
    app.get("/dashboard/courses",auth,() => {
         
    });
    app.post("/dashboard/courses/create", auth, () => {
        
    });
    app.get("/dashboard/users", auth, () => {
        
    });
}

module.exports = {
    adminHandler: adminHandler
}