export function exportToCSV(movies, filename = "kinospa_movies.csv") {
  if (!movies || !movies.length) {
    alert("Татах өгөгдөл олдсонгүй.");
    return;
  }

  const headers = ["Код", "Киноны нэр", "Төрөл жанр", "Найруулагч", "Он", "IMDb", "Үзэгчид"];
  const rows = movies.map((m) => [
    m.movie_code,
    `"${m.movie_title?.mn || ""}"`,
    `"${m.genre?.mn || ""}"`,
    `"${m.director || ""}"`,
    m.release_year,
    m.ratings?.IMDb || "-",
    `"${m.box_office?.Viewers || "-"}"`,
  ]);

  const csvContent = "\uFEFF" + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}
