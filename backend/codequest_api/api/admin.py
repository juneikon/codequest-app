from django.contrib import admin
from .models import User, Lesson, Battle, Progress

admin.site.register(User)
admin.site.register(Lesson)
admin.site.register(Battle)
admin.site.register(Progress)
