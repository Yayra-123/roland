from django.urls import path
from . import views
app_name = "index"
urlpatterns=[
    path('',views.home,name="home"),
    path('about/',views.about,name="about"),
    path('projet/',views.projet,name="projet"),
    path('contact/',views.contact_view,name="contact"),
]