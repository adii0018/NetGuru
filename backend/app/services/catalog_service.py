"""Business logic for NetGuru Services, Portals, and Exams catalogs."""

from app.core.exceptions import NotFoundError
from app.schemas.common import PaginationMeta
from app.schemas.exam import ExamCategoryItem, ExamItem
from app.schemas.portal import PortalCategoryItem, PortalItem
from app.schemas.service import ServiceCategoryItem, ServiceItem
from app.utils.data_loader import load_json_data
from app.utils.pagination import matches_category, matches_search, paginate_items


class ServicesCatalog:
    """Read-only catalog service for NetGuru digital services (Phase 1 JSON source)."""

    def __init__(self, filename: str = "services.json") -> None:
        self._filename = filename

    def _load(self) -> tuple[list[dict], list[ServiceItem]]:
        raw = load_json_data(self._filename)
        categories = sorted(raw.get("categories", []), key=lambda c: c.get("display_order", 999))
        items = sorted(
            (ServiceItem.model_validate(entry) for entry in raw.get("services", [])),
            key=lambda s: (s.display_order, s.name.lower()),
        )
        return categories, items

    def list_services(
        self,
        *,
        category: str | None = None,
        search: str | None = None,
        active_only: bool = True,
        page: int = 1,
        page_size: int = 20,
    ) -> tuple[list[ServiceItem], PaginationMeta]:
        """Filter and paginate digital services."""
        _, items = self._load()
        filtered = [
            item
            for item in items
            if (not active_only or item.is_active)
            and matches_category(item.category, item.category_slug, category)
            and matches_search(item, search, lambda s: (s.name, s.description, s.category))
        ]
        return paginate_items(filtered, page=page, page_size=page_size)

    def get_service_by_id(self, service_id: str) -> ServiceItem:
        """Return a single service by ID or raise NotFoundError."""
        _, items = self._load()
        for item in items:
            if item.id == service_id:
                return item
        raise NotFoundError(f"Service with ID '{service_id}' was not found.")

    def list_categories(self) -> list[ServiceCategoryItem]:
        """Return all service categories with active service counts."""
        categories, items = self._load()
        counts: dict[str, int] = {}
        for item in items:
            if item.is_active:
                counts[item.category_slug] = counts.get(item.category_slug, 0) + 1

        return [
            ServiceCategoryItem(
                slug=cat["slug"],
                name=cat["name"],
                description=cat["description"],
                service_count=counts.get(cat["slug"], 0),
                display_order=cat["display_order"],
            )
            for cat in categories
        ]


class PortalsCatalog:
    """Read-only catalog service for verified official government/university portals."""

    def __init__(self, filename: str = "portals.json") -> None:
        self._filename = filename

    def _load(self) -> tuple[list[dict], list[PortalItem]]:
        raw = load_json_data(self._filename)
        categories = sorted(raw.get("categories", []), key=lambda c: c.get("display_order", 999))
        items = sorted(
            (PortalItem.model_validate(entry) for entry in raw.get("portals", [])),
            key=lambda p: (p.display_order, p.name.lower()),
        )
        return categories, items

    def list_portals(
        self,
        *,
        category: str | None = None,
        search: str | None = None,
        page: int = 1,
        page_size: int = 20,
    ) -> tuple[list[PortalItem], PaginationMeta]:
        """Filter and paginate verified official portals."""
        _, items = self._load()
        filtered = [
            item
            for item in items
            if matches_category(item.category, item.category_slug, category)
            and matches_search(
                item,
                search,
                lambda p: (p.name, p.short_name, p.category, p.authority, p.description, str(p.official_url)),
            )
        ]
        return paginate_items(filtered, page=page, page_size=page_size)

    def list_categories(self) -> list[PortalCategoryItem]:
        """Return portal categories with verified portal counts."""
        categories, items = self._load()
        counts: dict[str, int] = {}
        for item in items:
            counts[item.category_slug] = counts.get(item.category_slug, 0) + 1

        return [
            PortalCategoryItem(
                slug=cat["slug"],
                name=cat["name"],
                portal_count=counts.get(cat["slug"], 0),
                display_order=cat["display_order"],
            )
            for cat in categories
        ]


class ExamsCatalog:
    """Read-only catalog service for verified examination information."""

    def __init__(self, filename: str = "exams.json") -> None:
        self._filename = filename

    def _load(self) -> tuple[list[dict], list[ExamItem]]:
        raw = load_json_data(self._filename)
        categories = sorted(raw.get("categories", []), key=lambda c: c.get("display_order", 999))
        items = sorted(
            (ExamItem.model_validate(entry) for entry in raw.get("exams", [])),
            key=lambda e: (e.display_order, e.name.lower()),
        )
        return categories, items

    def list_exams(
        self,
        *,
        category: str | None = None,
        conducting_body: str | None = None,
        search: str | None = None,
        page: int = 1,
        page_size: int = 20,
    ) -> tuple[list[ExamItem], PaginationMeta]:
        """Filter and paginate verified examination records."""
        _, items = self._load()
        body_filter = conducting_body.strip().lower() if conducting_body else ""
        filtered = [
            item
            for item in items
            if item.is_active
            and matches_category(item.category, item.category_slug, category)
            and (not body_filter or body_filter in item.conducting_body.lower())
            and matches_search(
                item,
                search,
                lambda e: (e.name, e.short_name, e.category, e.conducting_body, e.description),
            )
        ]
        return paginate_items(filtered, page=page, page_size=page_size)

    def list_categories(self) -> list[ExamCategoryItem]:
        """Return examination categories with active exam counts."""
        categories, items = self._load()
        counts: dict[str, int] = {}
        for item in items:
            if item.is_active:
                counts[item.category_slug] = counts.get(item.category_slug, 0) + 1

        return [
            ExamCategoryItem(
                slug=cat["slug"],
                name=cat["name"],
                exam_count=counts.get(cat["slug"], 0),
                display_order=cat["display_order"],
            )
            for cat in categories
        ]
