from django.urls import path
from .views import lab_exams

urlpatterns = [
    path("dashboards/lab_exams/", lab_exams),
]
