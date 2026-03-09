from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UserViewSet, LessonViewSet, BattleViewSet, ProgressViewSet

router = DefaultRouter()
router.register(r'users', UserViewSet, basename='user')
router.register(r'lessons', LessonViewSet, basename='lesson')
router.register(r'battles', BattleViewSet, basename='battle')
router.register(r'progress', ProgressViewSet, basename='progress')

urlpatterns = [
    path('', include(router.urls)),
]
