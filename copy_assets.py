import shutil
import os

source_dir = r"C:\Users\gagan gayakwad\.gemini\antigravity-ide\brain\88334cc1-8053-4647-a167-b53ec0a92e2b"
dest_dir = r"d:\WebDesign\Gym\public"

# Create destination folder if not exists
if not os.path.exists(dest_dir):
    os.makedirs(dest_dir)

files_to_copy = {
    "hero_bg_1781500618067.png": "hero_bg.png",
    "about_fitness_1781500648935.png": "about_fitness.png",
    "trainer_rahul_1781500742856.png": "trainer_rahul.png",
    "trainer_priya_1781500759733.png": "trainer_priya.png",
    "trainer_aman_1781500775201.png": "trainer_aman.png",
    "transformation_result_1781500709871.png": "transformation_result.png",
    "gallery_dumbbells_1781500811765.png": "gallery_1.png",
    "gallery_turf_1781500841402.png": "gallery_2.png",
    "gallery_rack_1781500865413.png": "gallery_3.png",
    "gallery_cardio_1781500890922.png": "gallery_4.png"
}

print("Starting asset copy...")
success_count = 0
for src_name, dest_name in files_to_copy.items():
    src_path = os.path.join(source_dir, src_name)
    dest_path = os.path.join(dest_dir, dest_name)
    
    if os.path.exists(src_path):
        try:
            shutil.copy2(src_path, dest_path)
            print(f"Copied: {src_name} -> {dest_name}")
            success_count += 1
        except Exception as e:
            print(f"Error copying {src_name}: {e}")
    else:
        print(f"Source file not found: {src_name}")

print(f"Copy complete. Successfully copied {success_count}/{len(files_to_copy)} files.")
