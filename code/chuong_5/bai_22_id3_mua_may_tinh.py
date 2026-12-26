import csv
from collections import Counter
from math import log2
from pathlib import Path
from pprint import pprint


def entropy(bang):
    dem = Counter(dong["Mua"] for dong in bang)
    h = 0
    for so_luong in dem.values():
        p = so_luong / len(bang)
        h -= p * log2(p)
    return h


def chia(bang, cot):
    nhom = {}
    for dong in bang:
        gia_tri = dong[cot]
        if gia_tri not in nhom:
            nhom[gia_tri] = []
        nhom[gia_tri].append(dong)
    return nhom


def gain(bang, cot):
    g = entropy(bang)
    for con in chia(bang, cot).values():
        g -= len(con) / len(bang) * entropy(con)
    return g


def build_tree(bang, cac_cot):
    dem = Counter(dong["Mua"] for dong in bang)
    da_so = dem.most_common(1)[0][0]
    if len(dem) == 1 or not cac_cot:
        return {"nhan": da_so}

    diem = {cot: gain(bang, cot) for cot in cac_cot}
    tot_nhat = max(diem, key=diem.get)
    con_lai = [cot for cot in cac_cot if cot != tot_nhat]
    nhanh = {}
    for gia_tri, con in chia(bang, tot_nhat).items():
        nhanh[gia_tri] = build_tree(con, con_lai)
    return {"cot": tot_nhat, "nhanh": nhanh, "mac_dinh": da_so}


def predict(cay, mau):
    while "cot" in cay:
        gia_tri = mau.get(cay["cot"])
        if gia_tri not in cay["nhanh"]:
            return cay["mac_dinh"]
        cay = cay["nhanh"][gia_tri]
    return cay["nhan"]


if __name__ == "__main__":
    with open(Path(__file__).with_name("mua_may_tinh.csv"), encoding="utf-8-sig") as tep:
        bang = list(csv.DictReader(tep))
    cac_cot = ["Tuổi", "Thu nhập", "Sinh viên", "Tín dụng"]
    for cot in cac_cot:
        print(cot, round(gain(bang, cot), 4))
    cay = build_tree(bang, cac_cot)
    pprint(cay, sort_dicts=False)
    mau_thu = [
        ["Trẻ", "Cao", "Có", "Tốt"],
        ["Già", "Cao", "Không", "Xuất sắc"],
        ["Trung niên", "Thấp", "Không", "Tốt"]
    ]
    for dong in mau_thu:
        print(dong, predict(cay, dict(zip(cac_cot, dong))))
