<?php
include_once '../../header.php';
?>

<div class="contentpanel">
    <div class="panel panel-default">
        <div class="panel-heading pageheader">
            <h4 class="panel-title"><i class="fa fa-map-marker"></i> <b>Peta Kos Banjarmasin</b></h4>
        </div><!-- panel-heading -->
        <div class="panel-body">
            <div class="row">
                <div class="col-md-12">
                    <div id="map" style="height: 500px"></div>
                </div><!-- col-md-6 -->
            </div><!-- row -->
        </div><!-- panel-body -->
    </div><!-- panel -->
</div>

<?php include_once '../../footer.php'; ?>

<script type="text/javascript" src="http://maps.google.com/maps/api/js?key=dadadasdadasdadadadadadadadadaryryryryrtyrtyrtyr=false"></script>

<script>
    var marker;

    function initialize() {
        var mapCanvas = document.getElementById('map');
        var mapOptions = {
            mapTypeId: google.maps.MapTypeId.ROADMAP
        }
        var map = new google.maps.Map(mapCanvas, mapOptions);
        var infoWindow = new google.maps.InfoWindow;
        var bounds = new google.maps.LatLngBounds();



        function bindInfoWindow(marker, map, infoWindow, html) {
            google.maps.event.addListener(marker, 'click', function() {
                infoWindow.setContent(html);
                infoWindow.open(map, marker);
            });
        }

        function addMarker(lat, lng, info) {
            var pt = new google.maps.LatLng(lat, lng);
            bounds.extend(pt);
            var marker = new google.maps.Marker({
                map: map,
                position: pt,
                icon: "../../assets/images/marker.png"
            });
            map.fitBounds(bounds);
            bindInfoWindow(marker, map, infoWindow, info);
        }

        <?php
        $query = mysqli_query($con, "SELECT * FROM tempat");
        while ($row = $query->fetch_array()) {
            $lat  = $row['lat'];
            $lng  = $row['lng'];
            $nama = $row['nama'];
            $jns   = $row['jns'];
            echo ("addMarker($lat, $lng, '<b>$nama<br>Kos Untuk : $jns</br>');\n");
        }
        ?>
    }
    google.maps.event.addDomListener(window, 'load', initialize);
</script>

<script type="text/html" id="edit_marker_template">
    <h4>Edit Marker</h4>
    <form class="edit_marker" action="#" method="post" data-marker-index="{{index}}">
        <p>
            <label for="marker_{{index}}_lat">Latitude:</label>
            <input type="text" id="marker_{{index}}_lat" value="{{lat}}" />
        </p>
        <p>
            <label for="marker_{{index}}_lng">Longitude:</label>
            <input type="text" id="marker_{{index}}_lng" value="{{lng}}" />
        </p>
        <input type="submit" value="Update position" class="btn btn-bricky" />
    </form>
</script>

<script>
    jQuery(document).ready(function() {
        Main.init();
        Maps.init();
    });
</script>