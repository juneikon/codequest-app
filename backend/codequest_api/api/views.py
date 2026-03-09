from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from .models import User, Lesson, Battle, Progress
from .serializers import UserSerializer, LessonSerializer, BattleSerializer, ProgressSerializer


class UserViewSet(viewsets.ModelViewSet):
    """User viewset"""
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]
    
    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def me(self, request):
        """Get current user profile"""
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def leaderboard(self, request):
        """Get top users by experience"""
        users = User.objects.order_by('-experience')[:10]
        serializer = self.get_serializer(users, many=True)
        return Response(serializer.data)


class LessonViewSet(viewsets.ModelViewSet):
    """Lesson viewset"""
    queryset = Lesson.objects.all()
    serializer_class = LessonSerializer
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        queryset = Lesson.objects.all()
        difficulty = self.request.query_params.get('difficulty')
        category = self.request.query_params.get('category')
        
        if difficulty:
            queryset = queryset.filter(difficulty=difficulty)
        if category:
            queryset = queryset.filter(category=category)
        
        return queryset


class BattleViewSet(viewsets.ModelViewSet):
    """Battle viewset"""
    queryset = Battle.objects.all()
    serializer_class = BattleSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Filter battles for current user"""
        user = self.request.user
        return Battle.objects.filter(challenger=user) | Battle.objects.filter(opponent=user)
    
    @action(detail=False, methods=['post'])
    def create_battle(self, request):
        """Create a new battle"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        battle = serializer.save(challenger=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
    @action(detail=False, methods=['get'])
    def my_battles(self, request):
        """Get current user's battles"""
        battles = self.get_queryset()
        serializer = self.get_serializer(battles, many=True)
        return Response(serializer.data)


class ProgressViewSet(viewsets.ViewSet):
    """Progress viewset"""
    permission_classes = [IsAuthenticated]
    queryset = Progress.objects.all()
    serializer_class = ProgressSerializer
    
    @action(detail=False, methods=['get'])
    def list(self, request):
        """List user progress"""
        progress, _ = Progress.objects.get_or_create(user=request.user)
        serializer = ProgressSerializer(progress)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def my_progress(self, request):
        """Get current user's progress"""
        progress, created = Progress.objects.get_or_create(user=request.user)
        serializer = ProgressSerializer(progress)
        return Response(serializer.data)
    
    @action(detail=False, methods=['post'])
    def lesson_completed(self, request):
        """Mark lesson as completed"""
        lesson_id = request.data.get('lesson_id')
        try:
            lesson = Lesson.objects.get(id=lesson_id)
            progress, _ = Progress.objects.get_or_create(user=request.user)
            progress.lessons_completed.add(lesson)
            progress.last_lesson = lesson
            progress.save()
            return Response({'status': 'success'}, status=status.HTTP_200_OK)
        except Lesson.DoesNotExist:
            return Response({'error': 'Lesson not found'}, status=status.HTTP_404_NOT_FOUND)
