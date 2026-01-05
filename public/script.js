let token = "";

async function register(){
  await fetch("/api/register",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body:JSON.stringify({
      name:rname.value,
      email:remail.value,
      password:rpass.value
    })
  });
  alert("Registered");
}

async function login(){
  const res = await fetch("/api/login",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body:JSON.stringify({
      email:lemail.value,
      password:lpass.value
    })
  });

  const data = await res.json();
  token = data.token;
  alert("Logged In");
}

async function saveSMTP(){
  await fetch("/api/smtp",{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
      "Authorization":"Bearer "+token
    },
    body:JSON.stringify({
      host:host.value,
      port:parseInt(port.value),
      secure:secure.value === "true",
      smtp_email:smtp_email.value,
      smtp_password:smtp_pass.value
    })
  });
  alert("SMTP Saved");
}

async function sendMail(){
  await fetch("/api/send",{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
      "Authorization":"Bearer "+token
    },
    body:JSON.stringify({
      to:to.value,
      subject:subject.value,
      text:body.value
    })
  });
  alert("Mail Sent");
}

async function loadSent(){
  const res = await fetch("/api/sent",{
    headers:{ "Authorization":"Bearer "+token }
  });
  sent.innerText = JSON.stringify(await res.json(),null,2);
}
