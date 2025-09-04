from django.shortcuts import render, redirect
from django.contrib import messages
from django.core.mail import send_mail
# Create your views here.
def home(request):
    return render(request,'index.html')

def about(request):
    return render(request,'a_propos.html')

def projet(request):
    return render(request,'projet.html')

def contact_view(request):
    if request.method == "POST":
        nom = request.POST.get("nom")
        email = request.POST.get("email")
        sujet = request.POST.get("sujet")
        message = request.POST.get("message")

        contenu = f"Message de {nom} ({email}):\n\n{message}"

        try:
            send_mail(
                sujet,
                contenu,
                email,  # email de l'expéditeur
                ["tonemail@gmail.com"],  # où recevoir le message
                fail_silently=False,
            )
            messages.success(request, "Votre message a été envoyé avec succès ✅")
        except Exception as e:
            messages.error(request, f"Erreur lors de l’envoi: {e}")

        return redirect("contact")  # redirection après envoi

    return render(request, "contact.html")
