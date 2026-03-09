from rest_framework import serializers
from .models import User, Lesson, Battle, Progress

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'avatar', 'level', 'experience', 'rank', 'created_at']
        read_only_fields = ['id', 'created_at']


class LessonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lesson
        fields = ['id', 'title', 'description', 'difficulty', 'content', 'code_example', 'category', 'order', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class BattleSerializer(serializers.ModelSerializer):
    challenger_name = serializers.CharField(source='challenger.username', read_only=True)
    opponent_name = serializers.CharField(source='opponent.username', read_only=True)
    lesson_title = serializers.CharField(source='lesson.title', read_only=True)
    
    class Meta:
        model = Battle
        fields = ['id', 'challenger', 'challenger_name', 'opponent', 'opponent_name', 'lesson', 'lesson_title', 'status', 'winner', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class ProgressSerializer(serializers.ModelSerializer):
    lessons_completed = LessonSerializer(many=True, read_only=True)
    user_info = UserSerializer(source='user', read_only=True)
    
    class Meta:
        model = Progress
        fields = ['id', 'user', 'user_info', 'lessons_completed', 'battles_won', 'total_battles', 'last_lesson', 'updated_at']
        read_only_fields = ['id', 'updated_at']
