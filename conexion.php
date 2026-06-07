<?php
    $conn=mysqli_connect("localhost", "root", "", "bdemsad34");
    
    if (!$conn) {
        die("Error de conexion" . mysqli_connect_error());
    }

    echo "conexion exitosa";

?>