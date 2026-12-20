#!/usr/bin/env bash
# Offline atlas inputs only. Filter the 1.17 GB regional archive in the pipe.
set -euo pipefail
mkdir -p .handoff
cd .handoff
fetch() {
    if [ ! -f "$2" ]; then
        curl --fail --location --retry 2 "$1" -o "$2.part"
        mv "$2.part" "$2"
    fi
}
tiles='https://storage.googleapis.com/open-buildings-temporal-data/v1/geotiffs/00a84_2023_06_30'
for tile in tile_V0OfBWLIf3A.tif tile_wF5zS9wytBY.tif; do
    fetch "$tiles/$tile" "$tile"
done
fetch 'https://ftp.ibge.gov.br/Cadastro_Nacional_de_Enderecos_para_Fins_Estatisticos/Censo_Demografico_2022/Arquivos_CNEFE/CSV/Municipio/31_MG/3120904_CURVELO.zip' 3120904_CURVELO.zip
if [ ! -f curvelo.csv ]; then
    curl --fail --location 'https://storage.googleapis.com/open-buildings-data/v3/polygons_s2_level_4_gzip/00b_buildings.csv.gz' |
        gzip -dc |
        LC_ALL=C awk -F, 'NR==1 || ($1 >= -18.77 && $1 <= -18.735 && $2 >= -44.446 && $2 <= -44.411)' > curvelo.csv.part
    mv curvelo.csv.part curvelo.csv
fi
fetch 'https://dataforgood-fb-data.s3.amazonaws.com/forests/v2/global/dinov3_global_chm_v2_ml3/chm/2110220221.tif' CHM-2110220221.tif
