from django.contrib import admin
from django.urls import path, include
from core.views import *

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', wish_view, name='wish'),
    path('timeline/', timeline_view, name='timeline'),
    path('quiz/', quiz_view, name='quiz'),
    path('letter/', letter_view, name='letter'),
]
