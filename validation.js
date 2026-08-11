function validateForm()
{
    var f = document.forms["reg"];

    if(f.fname.value == "")
    {
        alert("Enter First name");
        return false;
    }

    if(f.lname.value == "")
    {
        alert("Enter Last name");
        return false;
    }

    if(f.moname.value == "")
    {
        alert("Enter Mother's name");
        return false;
    }

    if(f.ph.value.length != 10)
    {
        alert("Phone number must have 10 digits");
        return false;
    }

    if(f.em.value.indexOf("@#") == -1)
    {
        alert("Invalid email");
        return false;
    }

    if(f.dob.value.indexOf("/") == -1)
    {
        alert("Enter DOB in dd/mm/yyyy format");
        return false;
    }

    if(f.photo.value == "")
    {
        alert("Upload photo");
        return false;
    }

    if(f.sgn.value == "")
    {
        alert("Upload Signature");
        return false;
    }

    alert(
        "Registration Successful!\n\n" +
        "First name : " + f.fname.value + "\n" +
        "Last name : " + f.lname.value + "\n" +
        "Phone number : " + f.ph.value + "\n" +
        "Email : " + f.em.value + "\n" +
        "DOB : " + f.dob.value
    );

    return true;
}