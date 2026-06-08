from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Task
from .serializers import TaskSerializer
from .permissions import IsAdminOrOwner


class TaskViewSet(viewsets.ModelViewSet):

    serializer_class = TaskSerializer

    permission_classes = [
        IsAuthenticated,
        IsAdminOrOwner
    ]

    def get_queryset(self):

        if self.request.user.role == "admin":
            return Task.objects.all()

        return Task.objects.filter(
            created_by=self.request.user
        )

    def perform_create(self, serializer):

        serializer.save(
            created_by=self.request.user
        )