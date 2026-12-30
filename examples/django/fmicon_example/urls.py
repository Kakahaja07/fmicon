from django.urls import path

from icons.views import index

urlpatterns = [
    path("", index, name="index"),
]
