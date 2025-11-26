from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('contacts/', views.contacts, name='contacts'),
    path('services/', views.services, name='services'),
    path('about/', views.about, name='about'),

]