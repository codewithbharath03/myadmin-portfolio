<?php

$conn = mysqli_connect(
    "localhost",
    "root",
    "",
    "myadmin"
);

if(!$conn){
    die("Connection Failed");
}

$name = $_POST['name'];
$email = $_POST['email'];
$message = $_POST['message'];

$sql = "INSERT INTO contact(name,email,message)
VALUES('$name','$email','$message')";

if(mysqli_query($conn,$sql)){
    echo "<script>
            alert('Message Sent Successfully');
            window.location='index.html';
          </script>";
}else{
    echo "Error";
}

mysqli_close($conn);

?>