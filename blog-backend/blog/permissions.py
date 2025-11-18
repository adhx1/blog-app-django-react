from rest_framework.permissions import BasePermission

class IsAuthorOrReadOnly(BasePermission):
    """
    Only the post author can update/delete the post.
    Everyone can read.
    """
    def has_object_permission(self, request, view, obj):
        # SAFE METHODS: GET, HEAD, OPTIONS
        if request.method in ("GET", "HEAD", "OPTIONS"):
            return True

        # Only author can edit/delete
        return obj.author == request.user
