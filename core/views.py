from django.shortcuts import render

# Create your views here.
def wish_view(request):
    return render(request, 'wish.html')
def timeline_view(request):
    return render(request, 'timeline.html')
def quiz_view(request):
    return render(request, 'quiz.html')
def letter_view(request):
    return render(request, 'letter.html')
