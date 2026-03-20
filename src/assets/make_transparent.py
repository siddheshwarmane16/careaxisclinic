from PIL import Image

def make_transparent(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()

    new_data = []
    # Change white (and near-white) pixels to transparent
    for item in datas:
        if item[0] > 240 and item[1] > 240 and item[2] > 240:
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)

    img.putdata(new_data)
    img.save(output_path, "PNG")

if __name__ == "__main__":
    make_transparent(
        r"c:\Users\Shree\Downloads\Premium Healthcare Clinic Website\src\assets\logo.png",
        r"c:\Users\Shree\Downloads\Premium Healthcare Clinic Website\src\assets\logo.png"
    )
