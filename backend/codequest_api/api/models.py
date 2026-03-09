from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    """Extended User model for CodeQuest"""
    avatar = models.CharField(max_length=255, blank=True)
    level = models.IntegerField(default=1)
    experience = models.IntegerField(default=0)
    rank = models.CharField(max_length=50, default='Novice')
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-experience']
    
    def __str__(self):
        return self.username


class Lesson(models.Model):
    """Lesson model"""
    DIFFICULTY_CHOICES = [
        ('beginner', 'Beginner'),
        ('intermediate', 'Intermediate'),
        ('advanced', 'Advanced'),
    ]
    
    title = models.CharField(max_length=255)
    description = models.TextField()
    difficulty = models.CharField(max_length=20, choices=DIFFICULTY_CHOICES)
    content = models.TextField()
    code_example = models.TextField(blank=True)
    category = models.CharField(max_length=100)
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['order']
    
    def __str__(self):
        return self.title


class Battle(models.Model):
    """Battle model"""
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
    ]
    
    challenger = models.ForeignKey(User, on_delete=models.CASCADE, related_name='challenges_made')
    opponent = models.ForeignKey(User, on_delete=models.CASCADE, related_name='challenges_received', null=True, blank=True)
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    winner = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='battles_won')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.challenger.username} vs {self.opponent.username if self.opponent else 'AI'}"


class Progress(models.Model):
    """User progress model"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='progress')
    lessons_completed = models.ManyToManyField(Lesson, blank=True)
    battles_won = models.IntegerField(default=0)
    total_battles = models.IntegerField(default=0)
    last_lesson = models.ForeignKey(Lesson, on_delete=models.SET_NULL, null=True, blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.user.username}'s Progress"
